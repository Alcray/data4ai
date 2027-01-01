"""Lecture 8: deterministic next-token update and recovery fixture.

Run: python3 training_lab.py
Only the Python standard library is required. No model or data downloads.
"""
import copy
import hashlib
import json
import math
import os
import random
import tempfile
from pathlib import Path


VOCAB = 5
RECORDS = [[0, 1, 2], [0, 3, 4, 3, 4], [1, 2, 1, 2],
           [0, 4], [3, 2, 4, 1, 2, 4]]
CONFIG = {"vocab": VOCAB, "records": RECORDS, "updates": 40,
          "warmup": 4, "peak": 0.05, "floor": 0.005,
          "beta1": 0.9, "beta2": 0.999, "epsilon": 1e-8,
          "decay": 0.01, "clip": 1.0, "records_per_update": 3}


def canonical(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":"),
                      allow_nan=False).encode()


def digest(value):
    return hashlib.sha256(canonical(value)).hexdigest()


def schedule(t, warmup, total, peak, floor):
    if not 1 <= t <= total or not 0 < warmup < total:
        raise ValueError("Require 1 <= update <= total and 0 < warmup < total")
    if t <= warmup:
        return peak * t / warmup
    progress = (t - warmup) / (total - warmup)
    return floor + (peak - floor) * (1 + math.cos(math.pi * progress)) / 2


def loss_and_gradient(weights, records):
    """Summed softmax NLL and its gradient for all next-token targets."""
    gradient = [0.0] * (VOCAB * VOCAB)
    loss = 0.0
    count = 0
    for record in records:
        for token, target in zip(record[:-1], record[1:]):
            start = token * VOCAB
            row = weights[start:start + VOCAB]
            maximum = max(row)
            exps = [math.exp(value - maximum) for value in row]
            denominator = sum(exps)
            loss += maximum + math.log(denominator) - row[target]
            for index, value in enumerate(exps):
                gradient[start + index] += value / denominator
            gradient[start + target] -= 1.0
            count += 1
    return loss, count, gradient


def clip(gradient, threshold):
    norm = math.sqrt(sum(value * value for value in gradient))
    if not math.isfinite(norm) or threshold <= 0:
        raise ValueError("Finite gradient and positive threshold required")
    scale = min(1.0, threshold / norm) if norm else 1.0
    return [value * scale for value in gradient]


def adamw(weights, first, second, gradient, step, rate,
          beta1=0.9, beta2=0.999, epsilon=1e-8, decay=0.01):
    """Mutate parameters and moment state after a complete logical batch."""
    for index, value in enumerate(gradient):
        first[index] = beta1 * first[index] + (1 - beta1) * value
        second[index] = beta2 * second[index] + (1 - beta2) * value * value
        corrected_first = first[index] / (1 - beta1 ** step)
        corrected_second = second[index] / (1 - beta2 ** step)
        weights[index] = ((1 - rate * decay) * weights[index]
                          - rate * corrected_first
                          / (math.sqrt(corrected_second) + epsilon))


def nested_tuple(value):
    return tuple(nested_tuple(item) for item in value) if isinstance(value, list) else value


class Runner:
    """Small causal bigram model; all mutable update/data state is explicit."""
    def __init__(self):
        init_rng = random.Random(31)
        self.weights = [init_rng.uniform(-0.1, 0.1) for _ in range(VOCAB * VOCAB)]
        self.first = [0.0] * len(self.weights)
        self.second = [0.0] * len(self.weights)
        self.step = self.scored = self.applied = self.passes = 0
        self.data_rng = random.Random(97)
        self.order = list(range(len(RECORDS)))
        self.data_rng.shuffle(self.order)
        self.cursor = 0

    def next_record(self):
        if self.cursor == len(self.order):
            self.data_rng.shuffle(self.order)
            self.cursor = 0
            self.passes += 1
        record_id = self.order[self.cursor]
        self.cursor += 1
        return record_id

    def update(self):
        ids = [self.next_record() for _ in range(CONFIG["records_per_update"])]
        batches = [[RECORDS[index]] for index in ids]
        total = sum(len(batch[0]) - 1 for batch in batches)
        gradient = [0.0] * len(self.weights)
        loss = 0.0
        for batch in batches:
            local_loss, _, local_gradient = loss_and_gradient(self.weights, batch)
            loss += local_loss
            gradient = [a + b / total for a, b in zip(gradient, local_gradient)]
        gradient = clip(gradient, CONFIG["clip"])
        self.step += 1
        rate = schedule(self.step, CONFIG["warmup"], CONFIG["updates"],
                        CONFIG["peak"], CONFIG["floor"])
        adamw(self.weights, self.first, self.second, gradient, self.step,
              rate, CONFIG["beta1"], CONFIG["beta2"], CONFIG["epsilon"],
              CONFIG["decay"])
        self.scored += total
        self.applied += total  # This FP64 CPU fixture has no simulated AMP skips.
        return {"ids": ids, "targets": total, "mean_loss": loss / total}

    def state(self):
        # JSON round trip creates a detached, portable representation.
        return json.loads(canonical({
            "schema": 1, "config_digest": digest(CONFIG),
            "weights": self.weights, "first": self.first, "second": self.second,
            "step": self.step, "scored": self.scored, "applied": self.applied,
            "order": self.order, "cursor": self.cursor, "passes": self.passes,
            "data_rng": self.data_rng.getstate(),
        }))

    @classmethod
    def restore(cls, state):
        required = set(cls().state())
        if not required <= state.keys():
            raise ValueError("Incomplete checkpoint")
        if state["schema"] != 1 or state["config_digest"] != digest(CONFIG):
            raise ValueError("Incompatible checkpoint identity")
        if sorted(state["order"]) != list(range(len(RECORDS))):
            raise ValueError("Invalid sampler permutation")
        if not 0 <= state["cursor"] <= len(RECORDS):
            raise ValueError("Invalid sampler cursor")
        for name in ("weights", "first", "second"):
            if len(state[name]) != VOCAB * VOCAB or not all(
                    type(value) in (int, float) and math.isfinite(value)
                    for value in state[name]):
                raise ValueError("Invalid numeric state")
        runner = cls()
        for name in ("weights", "first", "second", "step", "scored",
                     "applied", "order", "cursor", "passes"):
            setattr(runner, name, copy.deepcopy(state[name]))
        runner.data_rng.setstate(nested_tuple(state["data_rng"]))
        return runner

    def save(self, path):
        """Single-host atomic file replacement; not an object-store protocol."""
        path = Path(path)
        state = self.state()
        envelope = {"state": state, "sha256": digest(state)}
        temporary = path.with_suffix(".tmp")
        with temporary.open("wb") as stream:
            stream.write(canonical(envelope))
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(temporary, path)

    @classmethod
    def load(cls, path):
        envelope = json.loads(Path(path).read_text())
        if digest(envelope["state"]) != envelope["sha256"]:
            raise ValueError("Checkpoint checksum mismatch")
        return cls.restore(envelope["state"])


def run_checks():
    weights = Runner().weights
    loss, count, gradient = loss_and_gradient(weights, RECORDS[:2])
    # An independent finite-difference check validates the analytic gradient.
    for index in range(len(weights)):
        plus, minus = weights.copy(), weights.copy()
        plus[index] += 1e-6
        minus[index] -= 1e-6
        numerical = (loss_and_gradient(plus, RECORDS[:2])[0]
                     - loss_and_gradient(minus, RECORDS[:2])[0]) / 2e-6
        assert math.isclose(gradient[index], numerical, abs_tol=2e-8)
    pieces = [loss_and_gradient(weights, [record]) for record in RECORDS[:2]]
    accumulated = [sum(piece[2][i] / count for piece in pieces)
                   for i in range(len(weights))]
    reference = [value / count for value in gradient]
    wrong = [sum(piece[2][i] / piece[1] for piece in pieces) / len(pieces)
             for i in range(len(weights))]
    assert all(math.isclose(a, b, abs_tol=1e-15)
               for a, b in zip(accumulated, reference))
    assert max(abs(a - b) for a, b in zip(wrong, reference)) > 0.01
    assert math.isclose((200 + 3600) / (100 + 900), 3.8)
    assert all(math.isclose(a, b) for a, b in zip(clip([3.0, 4.0], 1.0), [.6, .8]))
    scalar, first, second = [1.0], [0.0], [0.0]
    adamw(scalar, first, second, [0.2], 1, 0.01, decay=0.1)
    assert math.isclose(scalar[0], 0.989, abs_tol=1e-8)
    rates = [schedule(t, 100, 2000, 3e-4, 3e-5)
             for t in (1, 100, 1050, 2000)]
    assert all(math.isclose(a, b, abs_tol=1e-15) for a, b in zip(
        rates, [3e-6, 3e-4, 1.65e-4, 3e-5]))
    assert 12 * 12 * 768 ** 2 + 32768 * 768 == 110100480
    assert 2 * 8 * 4096 * 65536 / 2 ** 30 == 4.0
    assert 8 * 4 * 16 * 1900 == 972800
    # Emulate a mean-reducing two-rank collective on unequal counts.
    ddp_mean = ((2 * 16000 / 9000) + (2 * 4000 / 9000)) / 2
    assert math.isclose(ddp_mean, 20000 / 9000)

    baseline = Runner()
    start_loss = loss_and_gradient(baseline.weights, RECORDS)[0]
    for _ in range(17):
        baseline.update()
    with tempfile.TemporaryDirectory(prefix="lecture8-lab-") as directory:
        checkpoint = Path(directory) / "checkpoint.json"
        baseline.save(checkpoint)
        resumed = Runner.load(checkpoint)
        wrong_sampler = Runner.load(checkpoint)
        wrong_sampler.cursor = 0
        reference_next = Runner.load(checkpoint)
        wrong_sampler.update()
        reference_next.update()
        assert wrong_sampler.state() != reference_next.state()
        for _ in range(17, 40):
            assert baseline.update() == resumed.update()
        assert baseline.state() == resumed.state()
        next_baseline = Runner.restore(baseline.state()).next_record()
        next_resumed = Runner.restore(resumed.state()).next_record()
        assert next_baseline == next_resumed
        for damage in ("missing_moments", "wrong_identity"):
            broken = copy.deepcopy(resumed.state())
            if damage == "missing_moments":
                del broken["first"]
            else:
                broken["config_digest"] = "different-experiment"
            try:
                Runner.restore(broken)
            except ValueError:
                pass
            else:
                raise AssertionError("Damaged checkpoint accepted")
        saved = json.loads(checkpoint.read_text())
        saved["state"]["weights"][0] += 1
        checkpoint.write_text(json.dumps(saved))
        try:
            Runner.load(checkpoint)
        except ValueError:
            pass
        else:
            raise AssertionError("Checksum failure not detected")
    end_loss = loss_and_gradient(baseline.weights, RECORDS)[0]
    assert end_loss < start_loss
    return {"gradient_check": "pass", "accumulation_check": "pass",
            "wrong_normalization_detected": True,
            "wrong_sampler_detected": True,
            "recovery_state_equal": True, "damaged_checkpoint_rejected": True,
            "successful_updates": baseline.step,
            "scored_targets": baseline.scored,
            "schedule_example": rates,
            "initial_fixture_loss_sum": start_loss,
            "final_fixture_loss_sum": end_loss}


if __name__ == "__main__":
    print(json.dumps(run_checks(), indent=2))

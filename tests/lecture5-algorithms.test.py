"""Exercise the executable reference algorithms in the canonical Lecture 5 QMD."""

from fractions import Fraction
from itertools import combinations
from pathlib import Path
import random
import re
import unittest


SOURCE = Path(__file__).resolve().parents[1] / "content/lectures/lecture-5.qmd"
BLOCKS = dict(re.findall(
    r"^```\{\.python #(l5-[\w-]+)\}\n(.*?)^```",
    SOURCE.read_text(), flags=re.MULTILINE | re.DOTALL,
))
EXAMPLES = {}
for label in (
    "l5-token-encoding", "l5-exact-verifier", "l5-minhash",
    "l5-lsh-candidates", "l5-representative-policy",
    "l5-winnowing", "l5-protected-closure", "l5-overlap-masking",
    "l5-contamination-key",
):
    exec(compile(BLOCKS[label], f"{SOURCE}#{label}", "exec"), EXAMPLES)


class LectureFiveAlgorithms(unittest.TestCase):
    def test_serialization_distinguishes_separator_aliases(self):
        a, b = ("a\x1fb", "c"), ("a", "b\x1fc")
        self.assertEqual("\x1f".join(a), "\x1f".join(b))
        encode = EXAMPLES["encode_tokens"]
        self.assertNotEqual(encode(a), encode(b))
        self.assertNotEqual(encode(()), encode(("",)))
        self.assertNotEqual(encode(("Ա", "🙂")), encode(("Ա🙂",)))

    def test_verifier_exhaustively_matches_rational_jaccard(self):
        universe = range(6)
        subsets = [
            set(items) for size in range(7)
            for items in combinations(universe, size)
        ]
        verify = EXAMPLES["jaccard_at_least"]
        for a in subsets:
            for b in subsets:
                for p, q in [(1, 4), (1, 2), (4, 5), (1, 1)]:
                    expected = bool(a and b) and (
                        Fraction(len(a & b), len(a | b)) >= Fraction(p, q)
                    )
                    self.assertEqual(verify(a, b, p, q), expected, (a, b, p, q))

    def test_verifier_validates_threshold(self):
        for p, q in [(0, 5), (6, 5), (1, 0)]:
            with self.assertRaises(ValueError):
                EXAMPLES["jaccard_at_least"]({1}, {1}, p, q)

    def test_minhash_is_stable_under_input_order(self):
        signature = EXAMPLES["minhash_signature"]
        shingles = [("Ա", "բ"), ("բ", "գ"), ("գ", "🙂")]
        self.assertEqual(signature(shingles, range(8)),
                         signature(shingles[::-1], range(8)))
        self.assertIsNone(signature(set(), range(8)))
        self.assertEqual(len(signature(shingles, range(8))), 8)
        self.assertNotEqual(
            EXAMPLES["stable_u64"](0, ("a\x1fb", "c")),
            EXAMPLES["stable_u64"](0, ("a", "b\x1fc")),
        )

    def test_lsh_respects_band_position_and_empty_route(self):
        signatures = {
            "A": (1, 2, 3, 4), "B": (1, 2, 8, 9),
            "C": (3, 4, 1, 2), "empty": None,
        }
        self.assertEqual(EXAMPLES["lsh_candidates"](signatures, 2, 2),
                         [("A", "B")])

    def test_lsh_deduplicates_pairs_and_rejects_bad_recipes(self):
        lsh = EXAMPLES["lsh_candidates"]
        signatures = {"C": (1,) * 4, "A": (1,) * 4, "B": (1,) * 4}
        self.assertEqual(lsh(signatures, 2, 2),
                         [("A", "B"), ("A", "C"), ("B", "C")])
        for bands, rows in [(0, 2), (2, 0), (3, 2)]:
            with self.assertRaises(ValueError):
                lsh(signatures, bands, rows)

    def test_lsh_matches_exhaustive_band_comparison(self):
        rng = random.Random(5)
        signatures = {
            f"doc-{i:02}": tuple(rng.randrange(3) for _ in range(8))
            for i in range(30)
        }
        expected = [
            (a, b) for a, b in combinations(sorted(signatures), 2)
            if any(signatures[a][i:i + 2] == signatures[b][i:i + 2]
                   for i in range(0, 8, 2))
        ]
        self.assertEqual(EXAMPLES["lsh_candidates"](signatures, 4, 2), expected)

    def test_representative_priority_keeps_direct_witnesses(self):
        neighbors = {"A": {"B"}, "B": {"A", "C"}, "C": {"B"}}
        choose = EXAMPLES["choose_representatives"]
        self.assertEqual(choose(["A", "B", "C"], neighbors),
                         (["A", "C"], {"B": "A"}))
        self.assertEqual(choose(["B", "A", "C"], neighbors),
                         (["B"], {"A": "B", "C": "B"}))
        kept, removed = choose(["C", "B", "A"], neighbors)
        for item, witness in removed.items():
            self.assertIn(witness, kept)
            self.assertIn(witness, neighbors[item])

    def test_branched_jaccard_graph_and_retained_witnesses(self):
        sets = {
            "A": {1, 2, 3, 4, 5},
            "B": {1, 2, 3, 4, 5, 6},
            "C": {2, 3, 4, 5, 6},
            "D": {1, 2, 3, 4, 5, 6, 7},
            "E": {1, 2, 3, 4, 5, 6, 7, 8},
        }
        verify = EXAMPLES["jaccard_at_least"]
        edges = {(a, b) for a, b in combinations(sets, 2)
                 if verify(sets[a], sets[b], 4, 5)}
        self.assertEqual(edges, {("A", "B"), ("B", "C"),
                                 ("B", "D"), ("D", "E")})
        neighbors = {doc: set() for doc in sets}
        for a, b in edges:
            neighbors[a].add(b)
            neighbors[b].add(a)
        choose = EXAMPLES["choose_representatives"]
        self.assertEqual(choose(list("ABCDE"), neighbors),
                         (["A", "C", "D"], {"B": "A", "E": "D"}))
        self.assertEqual(choose(list("BACDE"), neighbors),
                         (["B", "E"], {"A": "B", "C": "B", "D": "B"}))
        for order in [list("ABCDE"), list("BACDE")]:
            kept, removed = choose(order, neighbors)
            for doc, witness in removed.items():
                self.assertIn(witness, kept)
                self.assertIn(witness, neighbors[doc])
        reached, pending = set(), ["A"]
        while pending:
            doc = pending.pop()
            if doc not in reached:
                reached.add(doc)
                pending.extend(neighbors[doc] - reached)
        self.assertEqual(reached, set(sets), "All five form one component")

    def test_winnowing_ties_and_short_inputs(self):
        winnow = EXAMPLES["winnow"]
        self.assertEqual(winnow([8, 3, 5, 2, 2, 7], 3),
                         [(1, 3), (3, 2), (4, 2)])
        self.assertEqual(winnow([2, 2, 2, 2], 3), [(2, 2), (3, 2)])
        self.assertEqual(winnow([1, 2], 3), [])
        with self.assertRaises(ValueError):
            winnow([1], 0)

    def test_winnowing_covers_shifted_shared_runs(self):
        rng = random.Random(51)
        shingle_width, window_width = 3, 4
        shared_length = shingle_width + window_width - 1
        for _ in range(50):
            shared = [str(rng.randrange(1000)) for _ in range(shared_length)]
            left = ["prefix-a"] + shared + ["suffix-a"]
            right = ["prefix-b", "extra"] + shared + ["suffix-b"]
            selected = []
            for tokens, start in [(left, 1), (right, 2)]:
                hashes = [
                    EXAMPLES["stable_u64"](0, tuple(tokens[i:i + shingle_width]))
                    for i in range(len(tokens) - shingle_width + 1)
                ]
                selected.append({
                    (pos - start, value)
                    for pos, value in EXAMPLES["winnow"](hashes, window_width)
                    if start <= pos < start + window_width
                })
            self.assertTrue(selected[0] & selected[1])

    def test_contamination_key_and_computed_digest_example(self):
        key = EXAMPLES["contamination_key"]
        task = ("A tank contains 40 liters of water and loses 5 liters per hour. "
                "How much remains after 6 hours?")
        copy = "  " + task.upper().replace(" ", "  \n ") + "  "
        self.assertEqual(key(task), key(copy))
        digest = EXAMPLES["hashlib"].sha256(key(task).encode("utf-8")).hexdigest()
        self.assertEqual(digest[:12], "87efa3b8f082")
        self.assertNotEqual(key(task), key(task.replace("liters", "L")))
        self.assertNotEqual(key(task), key(task.replace("40", "400")))
        self.assertNotEqual(key(task), key("Բաքում կա 40 լիտր ջուր։"))
        page = "Worked examples. " + task + " Answer and discussion."
        self.assertNotEqual(key(task), key(page))
        self.assertIn(key(task), key(page), "The protected task is embedded, not an equal document")

    def test_decontamination_schema_protected_closure(self):
        children = {"protected": ["mirror", "translation"],
                    "translation": ["synthetic-solution"]}
        self.assertEqual(EXAMPLES["protected_closure"](["protected"], children),
                         {"protected", "mirror", "translation", "synthetic-solution"})
        self.assertEqual(EXAMPLES["protected_closure"](["translation"], children),
                         {"translation", "synthetic-solution"})

    def test_provenance_direction_multiple_parents_and_cycles(self):
        closure = EXAMPLES["protected_closure"]
        children = {
            "root": ["translation", "paraphrase"],
            "translation": ["solution"],
            "reference": ["solution"],
        }
        self.assertEqual(closure(["root"], children),
                         {"root", "translation", "paraphrase", "solution"})
        self.assertEqual(closure(["translation"], children),
                         {"translation", "solution"})
        children["solution"] = ["root"]
        self.assertEqual(closure(["root"], children),
                         {"root", "translation", "paraphrase", "solution"})
        self.assertEqual(closure(["unknown"], children), {"unknown"})

    def test_overlapping_masks_and_unicode_coordinates(self):
        mask = EXAMPLES["mask_union"]
        text = "Ա🙂 alex@example.org end"
        start, end = 3, 19
        self.assertEqual(text[start:end], "alex@example.org")
        self.assertEqual(mask(text, [(start, 12), (8, end), (5, 7)]),
                         ("Ա🙂 <SENSITIVE> end", [(start, end)]))
        self.assertEqual(len("Ա🙂 ".encode("utf-8")), 7)
        self.assertEqual(len("Ա🙂 ".encode("utf-16-le")) // 2, 4)
        self.assertEqual(mask("abcd", [(0, 2), (2, 4)], "*"),
                         ("**", [(0, 2), (2, 4)]))
        self.assertEqual(mask(text, []), (text, []))

    def test_masks_reject_invalid_bounds(self):
        for interval in [(-1, 2), (2, 1), (1, 1), (0, 5), (0.0, 2), (False, 2)]:
            with self.assertRaises(ValueError):
                EXAMPLES["mask_union"]("abcd", [interval])


if __name__ == "__main__":
    unittest.main()

# Independent review: Lectures 9–16

Internal authoring review, 27 September 2026. This is not student-facing course text.

## Verdict

These are good **technical reading drafts**, with stronger experimental reasoning than a typical survey of model-training methods. They are not yet evidence of a fully classroom-tested, turnkey course. The distinction matters: the equations and examples are generally careful, but live pacing, the transition from toy fixtures to real models, and instructor support still need work.

The strongest material is the connection between data decisions and measurable behavior: pairing evaluation outcomes, distinguishing prompt context from loss targets, separating candidate generation from selection, tracing synthetic-data admission, and measuring the complete teacher–student cost. The running documentation assistant supplies continuity without making one language or application compulsory (Lecture 16, line 54).

## Prioritized findings

### P2 — The release fixture accepts malformed abstention fields

Location: `content/lectures/lecture-16.qmd:194`, particularly the truthiness checks at lines 209–212.

The evaluator tests `p["abstain"]` as a Python truth value instead of validating that it is a Boolean. I reproduced both cases below:

- Set the unsupported question's abstention field to the string `"false"`, leaving its value `None`: the evaluator reports 3/3 correct and the release gate passes.
- Set an answerable question's abstention field to an empty string: it also passes as though it were the Boolean `False`.

This matters because the surrounding lesson asks students to use a release gate to reject malformed or unsupported model behavior. Add explicit prediction-schema validation, require `type(abstain) is bool`, and test string, integer, missing, and null fields. Keep schema failures distinct from semantic errors. The existing clean/tampered/unsupported fixture runs do pass their intended tests; those tests do not cover this case.

Reproduction from the repository root (reads the QMD block and executes it in memory; creates no files):

```bash
node --input-type=module <<'NODE'
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
const qmd = fs.readFileSync('content/lectures/lecture-16.qmd', 'utf8');
const block = qmd.match(/```python\n([\s\S]*?)```/)[1];
const definitions = block.replace('if __name__ == "__main__":\n    raise SystemExit(main())', '');
const check = '\np = deepcopy(PREDICTIONS)\np[1]["abstain"] = "false"\nprint(evaluate(p), release_gate(evaluate(p)))\n';
const result = spawnSync('python3', ['-c', definitions + check], { encoding: 'utf8' });
process.stdout.write(result.stdout);
process.stderr.write(result.stderr);
NODE
```

Observed: `{'correct': 3, 'total': 3, 'unsupported_answers': 0} True`. Desired: an explicit schema rejection, never a passing release.

### P2 — Lecture 11's live route is too ambitious for its declared prerequisites

Locations: `content/lectures/lecture-11.qmd:24` and `:28`; repeated policy-gradient/PPO coverage begins at `content/lectures/lecture-13.qmd:90` and `:157`. The corresponding Lecture 11 deck has 38 slides, including 13 formula slides.

The audience is told that a prior RL course is unnecessary, but the 90-minute route combines annotation, reward modeling, first exposure to policies and advantages, KL control, PPO, a Lagrange-multiplier-derived optimal policy, DPO, audits, and a numerical lab. The written derivations are useful; the problem is the number of first-time conceptual transitions, not simply word count. Lecture 13 then teaches much of the RL foundation again.

Make the core Lecture 11 route preference records → Bradley–Terry likelihood → reference-relative DPO → numerical/data audit. Treat PPO as a short comparison or an explicitly optional appendix, then develop it fully in Lecture 13. Mark core/extension slides so the browser deck actually implements the promised 90-minute route. At present the notes identify optional prose, but the deck has no corresponding teaching-route distinction.

### P2 — The real-model practicum is specified, not supplied

Locations: `content/lectures/lecture-15.qmd:173` and `:406`; the optional transition to a trained model is similarly open-ended at `content/lectures/lecture-10.qmd:330` and `content/lectures/lecture-13.qmd:372`.

The standard-library laboratories successfully isolate important ideas and are appropriate before expensive training. However, Lecture 15 jumps from a PyTorch loss function to an assignment involving teacher access, compatible tokenizers, four target variants, training controls, and deployment measurement without providing a pinned runnable environment, starter corpus, training command, hardware envelope, or small reference run. In this workspace the PyTorch block currently fails at import because PyTorch is not installed. That is not evidence that the loss is mathematically wrong; it shows that the course does not yet ship its runtime.

Supply one minimal, licensed, pinned end-to-end model experiment shared across these lectures, with a CPU-only tensor-test path and a clearly costed optional training path. Include starter data, manifests, expected assertions, and instructor results. Until then, call the advanced labs guided experiment briefs rather than turnkey practicals.

### P3 — More real artifacts would improve the narrative and the breadth

Locations: `content/lectures/lecture-14.qmd:256` and `:287`; `content/lectures/lecture-15.qmd:330`.

The text opens with concrete failures, but many later sections return to repeated advice about frozen protocols, lineage, family splits, and independent evaluation. Those are correct and central. Their repetition can nevertheless flatten the story. Published methods are often introduced in one cautious paragraph followed by questions rather than by examining an actual record, ablation, or result.

For each lecture, choose one real, source-linked artifact to inspect closely: a preference pair, a verifier failure, a generated-data lineage record, a short reported ablation, or a teacher/student response pair. Keep the caveats, but let the artifact carry more of the explanation. Lecture 14 in particular is mainly about instruction/task synthesis; one compact document-rephrasing or simulation case would better support the broader “synthetic data at scale” title. This is an enhancement, not a factual defect, and should not expand the live route indiscriminately.

## What is working well

- **Scientific scope:** The material repeatedly distinguishes an observed gain from a causal claim. The CPT/SFT factorial example explicitly acknowledges unequal total compute, and the distillation discussion does not promise that soft targets always beat source text.
- **Mathematical care:** Response shifts, token-versus-sequence normalization, old-versus-reference policies, inclusive group baselines, KL support, context distributions, and tokenizer incompatibility are treated explicitly. These are frequent omissions in simpler tutorials.
- **Pedagogy:** Worked numbers appear close to abstractions; checkpoints ask for interpretation rather than vocabulary recall. The reward-hacking fixture and selected-versus-oracle success fixture are especially effective.
- **Practical access:** The main laboratories in 9–14 and 16 require no GPU or paid API. Generated code is not casually executed, and the RL fixture clearly identifies itself as a bandit demonstration rather than a full GRPO implementation.
- **Presentations:** The decks follow the chapters, use restrained phrase-level text, and preserve worked arithmetic, questions, and speaker notes. They should support an instructor rather than compete with the full chapter. Their 34–38 slides per session need a deliberate core route, especially for Lectures 11, 13, and 15.
- **Sources:** Primary research is linked, and illustrative numbers are labeled as constructed. The sampled method descriptions agree with their primary sources: [DPO](https://arxiv.org/abs/2305.18290), [DeepSeekMath/GRPO](https://arxiv.org/abs/2402.03300), [GKD](https://arxiv.org/abs/2306.13649), and [Qwen3](https://arxiv.org/abs/2505.09388).

## Verification performed and limits

I read all eight chapter structures and their substantive explanations, derivations, labs, and conclusions. I inspected every deck's slide sequence and every formula/table/bar/code specification, plus selected speaker notes. This was a content review, not a fresh screenshot-based layout review of all 286 slides.

I executed every standard-library Python block in Lectures 9–14 and 16. The expected outputs and assertions passed. Lecture 16's clean, tampered, and unsupported-answer modes returned the documented exit codes 0, 2, and 1. I additionally reproduced the abstention-schema defect above.

Independent numerical checks confirmed perplexity and pass@k, the paired confidence interval, LoRA parameter counts, factorial interaction, the reward–KL example and DPO derivatives, candidate coverage and verifier precision, group success probability, synthetic yield/cost, logit-storage size, distillation break-even cost, and the zero-event risk bound. A finite-difference calculation independently matched the soft-target gradient. The PyTorch implementation was **not executed** because its dependency is absent; mathematical checks do not substitute for tensor/autograd integration tests.

I checked the identities and relevant high-level method descriptions of the four primary sources linked above. I did not reproduce published training experiments, fact-check every claim in every cited paper, test actual student learning, or time a live delivery. No claim of classroom readiness should imply those checks occurred.

## Recommended readiness gate

Fix the release schema defect; choose explicit core slide routes; provide one pinned real-model starter lab with instructor outputs; then run a timed pilot with a student or colleague who did not author the material. A pilot should reveal where notation needs another worked example and which exercises fit the session. The drafts are a strong basis for that process, not a reason to skip it.

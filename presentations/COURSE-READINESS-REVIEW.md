# Course readiness review: draft Lectures 4–16

Internal authoring review, 27 September 2026. The review did not change the chapter text.

## Bottom line

The course has a strong technical foundation, but **good reference chapters are not yet a fully ready course**. The useful distinctions, derivations, worked numbers, and experimental controls are already there. The next pass should concentrate on correctness fixes, the live teaching route, and runnable practicals—not adding more topics.

Lectures 4–8 are especially dense: approximately 7,900–9,500 whitespace-delimited words each, including code and formulas. Lecture 8 alone has 90 numbered subsections. Those chapters should be treated as reference readings; their new browser decks select a narrower route. Lectures 9–16 have clearer 90-minute routes and a coherent documentation-assistant story, but those routes have not been timed with students.

## Fix before treating the course as ready

1. **Make the filtering example internally consistent.** In `content/lectures/lecture-4.qmd:1343`, the threshold table reads as measurements over one held-out population. Yet `retained × precision / recall` implies approximately 6,906, 6,625, 6,278, and 6,202 good documents across its rows. An exact common-population table needs one denominator. If independent audit estimates were intended instead, explain their sampling and uncertainty. The new deck does not reproduce the inconsistent recall column.

2. **Validate the release-checker schema.** In `content/lectures/lecture-16.qmd:194`, truthiness checks accept a string such as `"false"` in the Boolean `abstain` field and can award a passing release. Require an actual Boolean and test malformed fields. The exact reproduction is in [the Lectures 9–16 review](REVIEW-9-16.md).

3. **Repair the course-wide alignment.** The opening objective in `content/lectures/lecture-4.qmd:63` frames Eastern Armenian adaptation as the shared project, rather than an optional case study. The new slides use it only as an illustrative multilingual corpus. `content/lectures/lecture-7.qmd:1158` refers to a COPA case that is absent from the current Lecture 3. The appended quiz mappings in `app/InteractiveLearning.tsx:91` and `:115` also retain the old order: mixture selection is attached to Lecture 6, while tokenizer fertility is attached to Lecture 7. These should match the current tokenization → mixtures sequence.

4. **Separate the live lesson from the reference material.** Reduce first-time conceptual transitions, not just slide count. Lecture 11 currently introduces reward models, RL, KL control, PPO, and a full DPO derivation in one session; Lecture 13 then repeats the RL foundations. Keep a short comparison in 11 and make 13 the detailed policy-optimization session. For 4–8, choose core derivations and move implementation breadth into a separate practical or preparation work.

5. **Ship a reproducible real-model practical.** The small standard-library fixtures are valuable correctness demonstrations, but they do not implement the complete training project. A minimal pinned environment, licensed starter data, training command, hardware/cost envelope, expected assertions, and instructor reference outputs would bridge that gap. The PyTorch-dependent distillation code has not been run in this workspace because PyTorch is absent.

6. **Remove authoring residue and complete source attribution.** Examples include “Supplied Lecture 3 draft” at `content/lectures/lecture-5.qmd:2009`, “Revised Lecture” references at `content/lectures/lecture-6.qmd:2287`, and unnamed “supplied materials” at `content/lectures/lecture-4.qmd:2131`. These are not meaningful references for students. The warmup trap in Lecture 8 is explicitly intentional, not an unnoticed arithmetic error, but its initial bad recipe should be labeled as a debugging exercise before students encounter it.

## What is already good

- The pretraining block connects acquired bytes to document identity, model-facing tokens, realized exposure, and restartable optimization. That is a useful causal sequence rather than a list of tools.
- The chapters distinguish often-confused quantities: retained precision versus recall, retrieval versus duplicate decisions, source probabilities versus token exposure, allocated positions versus loss-bearing targets, and candidates generated versus answers selected.
- The post-training block explains objectives and assumptions rather than promising universal gains. It distinguishes teacher outputs from probability targets and toy demonstrations from evidence of real-model improvement.
- Worked examples and prediction questions make the abstractions discussable. The checkpoint-recovery, target-conservation, verifier-selection, and reward-shortcut examples are particularly useful teaching anchors.

## What this review establishes—and what it does not

The chapter reviewers read Lectures 4–16 and inspected the corresponding presentation content. They checked selected derivations, numerical examples, and primary sources. All standard-library Python blocks in 9–14 and 16 ran with their expected nominal outputs; additional malformed-input testing exposed the Lecture 16 defect. The review of 4–8 and detailed findings for 9–16 are documented in the accompanying reports:

- [Lectures 4–5](REVIEW-4-5.md)
- [Lectures 6–8](REVIEW-6-8.md)
- [Lectures 9–16](REVIEW-9-16.md)

Independent spot checks also confirmed the Lecture 5 LSH probabilities and Lecture 8 parameter-count arithmetic. The scaling discussion was checked against [Hoffmann et al.](https://arxiv.org/abs/2203.15556), and the mixed-precision/reduction assumptions against the [PyTorch AMP examples](https://docs.pytorch.org/docs/2.14/notes/amp_examples.html) and [DDP documentation](https://docs.pytorch.org/docs/2.14/generated/torch.nn.parallel.DistributedDataParallel.html).

This is not a reproduction of the cited research, a completed GPU training run, an exhaustive proof of every code path, or a classroom trial. Presentation layout checks likewise do not establish learning outcomes. After the priority fixes, the most useful readiness test is a timed lesson with someone who did not author the material, followed by a clean-environment run of the practical.

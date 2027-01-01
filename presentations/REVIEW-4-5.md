# Review of Lectures 4–5

## Verdict

Strong technical draft chapters, not yet a fully classroom-ready course release. The central reasoning is unusually good: measurements are separated from policies, denominator choices are explained, rejected material is audited, and claims about contamination and privacy are appropriately bounded. The main weaknesses are course-scope drift, workload, authoring residue, an inconsistent illustrative table, and incomplete exercise packaging.

The new browser decks select a focused teaching route rather than turning every subsection into a slide. Lecture 4 has 40 content slides and Lecture 5 has 41, each with four answer-reveal pauses, source footers, and speaker notes. The existing chapter prose has not been changed.

## Issues to resolve before publication

1. **The course is still framed as an Armenian-model project.** [Lecture 4:63](/home/aayrapetyan/data4ai/content/lectures/lecture-4.qmd:63) says “Our continued-pretraining objective” is Eastern Armenian technical language. [Lecture 5:51](/home/aayrapetyan/data4ai/content/lectures/lecture-5.qmd:51) continues “the same running project.” This conflicts with a language-agnostic course where Armenian is a possible case study. The decks explicitly use it as an illustrative multilingual case, but the chapters need a separate scope edit.

2. **Lecture 4's threshold table does not describe one internally consistent exact population.** At [Lecture 4:1345](/home/aayrapetyan/data4ai/content/lectures/lecture-4.qmd:1345), `retained × precision / recall` implies approximately 6,906, 6,625, 6,278, and 6,202 good documents across four thresholds. That denominator should remain fixed for exact metrics on the same population. If these are independent estimates, the sampling/uncertainty explanation is missing; otherwise derive the table from one common labeled fixture. The deck teaches the decision rule without reproducing this table.

3. **The full assignments are larger than a single class.** Lecture 4 contains 9,456 whitespace-delimited words, 16 major numbered sections, and a nine-artifact deliverable at [Lecture 4:2047](/home/aayrapetyan/data4ai/content/lectures/lecture-4.qmd:2047). Lecture 5 has 7,875 words, 30 numbered sections, and six practical parts from [Lecture 5:1847](/home/aayrapetyan/data4ai/content/lectures/lecture-5.qmd:1847). That is useful reference depth, but not an executable 90-minute session without a marked core route and separate homework. Each deck's final speaker note supplies a 90-minute route and reserves 15 minutes for a bounded lab.

4. **Exercise fixtures are promised, not packaged.** [Lecture 5:1903](/home/aayrapetyan/data4ai/content/lectures/lecture-5.qmd:1903) says the instructor provides a protected fixture, but no corresponding fixture asset or ready-to-run lab package was found in the repository file inventory. The chapter contains useful embedded examples; a complete class release still needs an explicit downloadable fixture, expected outputs, and a command to run it. The decks use the chapter's tiny examples and do not imply that an external fixture already exists.

5. **Student-facing text exposes supplied-material/authoring history.** [Lecture 4:2131](/home/aayrapetyan/data4ai/content/lectures/lecture-4.qmd:2131) discusses “supplied materials,” and [Lecture 5:2009](/home/aayrapetyan/data4ai/content/lectures/lecture-5.qmd:2009) cites “[C0] Supplied Lecture 3 draft.” These should become named, accessible sources or be removed from student prose. They were not copied into the decks.

6. **Citation presentation does not follow the course style.** Both chapters use manually written reference lists instead of citation tokens from the shared bibliography. Examples include the unlinked FineWeb discussion at [Lecture 4:341](/home/aayrapetyan/data4ai/content/lectures/lecture-4.qmd:341) and the manual list beginning at [Lecture 4:2102](/home/aayrapetyan/data4ai/content/lectures/lecture-4.qmd:2102). Nearby attribution should be added so students can distinguish a published result from a constructed example.

7. **A small math escape is broken.** [Lecture 5:431](/home/aayrapetyan/data4ai/content/lectures/lecture-5.qmd:431) contains a literal tab followed by `au` instead of the intended `\tau`. The deck renders the numerical threshold directly and avoids carrying over the rendering error.

8. **The DOM baseline needs an explicit failure fixture.** [Lecture 4:360](/home/aayrapetyan/data4ai/content/lectures/lecture-4.qmd:360) visits both list items and their nested paragraphs, so nested markup can duplicate content. Joining `stripped_strings` can also alter preformatted whitespace. The chapter correctly labels this a non-production baseline at line 377; the missing piece is a fixture making these particular failures teachable rather than accidental. The deck calls out both risks.

## Particularly strong material

- [Lecture 4:1229](/home/aayrapetyan/data4ai/content/lectures/lecture-4.qmd:1229): the retained/rejected audit correctly restores population weights and separates precision, recall, and prevalence.
- [Lecture 4:845](/home/aayrapetyan/data4ai/content/lectures/lecture-4.qmd:845): the rare-language base-rate example gives the right intuition and arithmetic.
- [Lecture 4:1665](/home/aayrapetyan/data4ai/content/lectures/lecture-4.qmd:1665): the keyness discussion explicitly recognizes before/after dependence and multiple comparisons instead of presenting a naive significance claim.
- [Lecture 5:461](/home/aayrapetyan/data4ai/content/lectures/lecture-5.qmd:461): the MinHash derivation explains the first element of the union rather than asking students to memorize the identity.
- [Lecture 5:703](/home/aayrapetyan/data4ai/content/lectures/lecture-5.qmd:703): separate candidate-retrieval and decision error budgets give students an actionable systems diagnosis.
- [Lecture 5:1162](/home/aayrapetyan/data4ai/content/lectures/lecture-5.qmd:1162) and [Lecture 5:1440](/home/aayrapetyan/data4ai/content/lectures/lecture-5.qmd:1440): contamination scans and corpus cleanup are not overclaimed as independence or formal privacy guarantees.

## Review scope and verification

Both QMD files were read in full. All 81 new content slides were checked for section mapping, source footer, note length, title length, row/item limits, and code-line limits; their TypeScript data passed ESLint. Browser layout and integration are checked separately by the coordinating agent.

Independent numerical checks covered the LID base-rate calculation, accepted/rejected weighted recall, threshold-table denominator consistency, the A–B–C Jaccard example, MinHash's identity over all 720 permutations of a six-element union, 16-by-8 banding probabilities, MinHash standard deviation, and multi-span reverse-offset masking. These checks passed except the threshold-table issue above. This is not a claim that every code snippet or every bibliographic claim was executed or re-audited.

Primary-source spot checks included [Unicode normalization](https://unicode.org/reports/tr15/), [FineWeb's extraction pipeline](https://huggingface.co/datasets/HuggingFaceFW/fineweb), [GlotLID](https://aclanthology.org/2023.findings-emnlp.410/), [MaskLID](https://aclanthology.org/2024.acl-short.43/), [DataComp-LM](https://arxiv.org/abs/2406.11794), [Lee et al. on deduplication](https://aclanthology.org/2022.acl-long.577/), and the authors' [MMDS similarity-search chapter](https://infolab.stanford.edu/~ullman/mmds/ch3n.pdf) search excerpt for the banding derivation. The MMDS PDF body fetch timed out; its derivation was also checked directly from the stated independence assumptions.

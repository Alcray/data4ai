---
name: create-lecture
description: >
  Write a new lecture or rewrite an existing one for the Data for AI course in this repository
  (content/lectures/*.qmd) in the author's own style: facts stated plainly, real examples with
  links, every term and formula explained, minimal visuals. Use it whenever the user asks to
  write, draft, rewrite, clean up, restructure, shorten, deepen, or fix the language of a
  lecture or a lecture section; to turn notes or another model's draft into a lecture; or to
  bring Lectures 3–15 up to the standard of Lectures 1–2 — even when they only say "do lecture
  N", "make this read like lecture 1", or leave review comments on a lecture page.
---

# Create or rewrite a lecture (Data for AI)

The author hand-edited the Introduction, Lecture 1 and Lecture 2 over many review rounds. Those
three are the standard. The text of Lectures 3–15 was produced by models and mostly never
reviewed; the author does not like how it reads. This skill records what he changed, removed
and asked for, so a new or rewritten lecture needs far fewer review rounds.

Almost every rule below comes from a correction he made; the quotes are in
`references/feedback-log.md`, which you should open when a rule is unclear or two rules pull
against each other. A few rules extend his corrections to cases he has not reviewed yet (mostly
the text of Lectures 9–15); those are marked *(inferred)*, and if he contradicts one, his word
wins and the skill should be updated. `content/COURSE_STYLE.md` and `AGENTS.md` still apply;
this skill is the detailed layer on top of them.

## Before writing

1. Read `content/COURSE_STYLE.md`.
2. Read the parts of `content/lectures/lecture-1.qmd` and `lecture-2.qmd` closest to what you
   are about to write (an opening, a benchmark example, a formula with its explanation, a
   screenshot figure, "What to remember"). Copy their sentence style and their components.
3. Read `content/lectures/curriculum.qmd` and skim the neighbouring lectures so the new text
   does not repeat or pre-empt them.
4. Collect what the author gave you: notes, a pasted draft, browser comments. These state
   intent, not final wording (see "Working from the author's notes").
5. Find the real material first: the papers, announcements, model cards, dataset records,
   screenshots and numbers the lecture will be built on. A section with no real source behind
   it is usually a section to cut.

File numbering: from file 8 onward the file number is not the lecture number.
`lecture-8.qmd` is Lecture 7.5, `lecture-9.qmd` is Lecture 8, `lecture-10.qmd` is Lecture 9, and
so on up to `lecture-16.qmd` = Lecture 15. Check the `title:` line before editing.

## The voice

In his words: "do not explain something as you're explaining to people, just explain like
they're the facts", and, about titles, "only scientific and simple sentences".

### State facts

Write declarative sentences whose subject is the thing being taught: a model, a dataset, a
method, a company, a number. Lecture 1 opens like this:

> The Transformer supplied the architecture. The next wave of progress changed almost
> everything around it: the training objective, the interface, the evaluation protocol, the
> amount of computation used at inference time, and eventually the kinds of input and output a
> model could handle.

He does want lectures "detailed and interesting", told as a story. In Lecture 1 the story is
made of real events in order: the ChatGPT launch, the GPT-2 staged release, the Llama 4
controversy, the DeepSeek shock. The interest comes from the facts.

*(Inferred)* Do not open with an invented scene, a character, a dilemma, or a rhetorical
question. The machine drafts of Lectures 9–15 open like this:

> The assistant reads the correct manual, quotes the correct rate limit, and still gives the
> wrong answer. […] This failure is more interesting than a missing fact. The ingredients were
> present.

He has not reviewed those openings, but he removed the same device wherever he met it in the
decks (the "Running example" slide, "One record through Lecture 5", the title-slide line "The
page looked clean. The equation disappeared.") and asked for "random examples" and "random
numbers" to go.

### Say what a thing is

Prefer the positive statement. The author's instruction for a learning objective was "lets use
the system of do osmething, not not to do".

| Draft | What the author wanted |
|---|---|
| read a benchmark result as a measurement with a protocol, not as a property of a model | interpret a benchmark result by connecting its score to the checkpoint, evaluation protocol, and uncertainty |
| BART and T5 are not encoder-only models. | BART and T5 are encoder–decoder models, like the original Transformer. |
| The `####` delimiter—not `\boxed{}`—is part of GSM8K's original answer format. | (deleted; the code block already shows `#### 27`) |
| It became common to say that "NLP was solved." That was never literally true: … | A paragraph on what instruction tuning changed, followed by a base-model vs instruct-model example. |

The cases he removed share a cause: the negation was there to correct a slip, to defend a
claim nobody attacked, to hedge, or to add a rhetorical tail ("—not as standalone scores").

A contrast stays when the contrast is the lesson. He called Lecture 1's "Preference is not
truth" note "amazing", and Lecture 2 keeps "'Real' does not mean correct, and 'synthetic' does
not mean labeled." Check each one: if the sentence still teaches after deleting the "not Y"
half, delete that half. One precise qualification is fine where a reader would otherwise draw a wrong
conclusion from real evidence (Lecture 1's Llama 4 section). A disclaimer after every claim
("It does not establish…", "This is a diagnostic model, not a universal law") is not.

### No sentences about the text itself

Delete any sentence whose subject is the lecture, the example, the reader's thinking, or the
author:

- Lead-ins and reframings: "The two questions above are a first cut.", "The useful question is
  therefore not 'What can AI do?' in the abstract. Ask: …", "Three episodes explain the shape
  without pretending that they are the only cause", "The central question is: …".
- Disclaimers about examples: "These are illustrative rankings, not rows from a released
  training dataset.", "This is deliberately not a production extractor.", "Nothing in this
  example is a universal recommended configuration.", "toy example".
- Internal notes: "This is more precise than saying …".
- Pointers to other lectures: "Lecture 3 turns this source record into a provenance graph;
  Lectures 4 and 5 examine …". A lecture stands alone. Do not tell students where a topic is
  covered elsewhere and do not open with a recap of earlier lectures.
- Anything about the prompt, the author's notes, a correction, or the editing history.

When a disclaimer is truly needed, it becomes a short asterisk note under the example, as the
author asked for constructed mixture numbers: "\* Example numbers; do not infer a good data
distribution from them."

Plain connective wording is what he substitutes for a lead-in. He replaced "The two questions
above are a first cut. A complete record should also identify" with "Additionally, besides
origin and supervision, describe every record with two more questions:".

### No slogans

On slides he removed every catchphrase and named them: "A graph, not an assembly line — every
stage feeds back.", "The interface was the discontinuity.", "A random sample from a narrow
frame is still narrow." In Lecture 1's text the same ideas are ordinary sentences inside a
paragraph ("These stages form a graph rather than a one-way assembly line. Evaluation changes
the next data mixture.").

*(Inferred)* Hold lecture text to the same standard: no maxim set off on its own line, in bold,
or in a blockquote, as the machine drafts do ("> **The model trains on the tensors we
construct, not on the corpus we intended to represent.**"), and no dramatic one-line
paragraph.

Headings are plain, in sentence case, and name the topic or state a fact: "The ChatGPT moment",
"RLHF: teaching a model what people prefer", "Match the metric to the task", "Unlabeled data
can train a base model", "Preference is not truth". If the honest title of a table is
"Examples", call it "Examples" ("I guess the title is incorrect for this table … maybe we can
simply call this examples"). *(Inferred from his slide-title rule: "only scientific and simple
sentences")* a literary heading such as "A trace is an artifact, not a transparent window"
becomes "Reasoning traces".

### Simple ideas stay simple

When an idea is simple, give the example first, then one or two plain sentences on the
difference, then the formula if one is needed. On pass@k and majority@k: "This is super simple
term that for some reason we are making super hard." Lecture 1 shows the target form: a
five-line text block of sampled answers, the vote count, and one sentence on how it differs
from pass@k.

### Lists

Items are parallel and start lowercase when they complete a sentence. He removed the trailing
"and" from the second-to-last item twice; leave it out.

## Content

### Every term is defined where it first appears

One sentence of definition, then a concrete example. Across two Lecture 3 reviews he asked for
exactly this again and again: strata, oversampling, prevalence, crawler frontier, seed domain,
sitemap, crawler-access policy, yield. If a word could send a graduate student to a search
engine, define it in place. Bold the term at its definition and nowhere else.

### Examples are real

A real example beats a constructed one every time he has had the choice. Sources, in the order
he reaches for them:

- **Published experiments**, with the actual numbers and a link: the 80-question order-swap
  position-bias experiment replaced a made-up one ("lets maybe have the correct example of
  position bias, not this made up one. especially if we have a paper").
- **Real artifacts**: a screenshot of the actual post or article linked to its source (Sam
  Altman's ChatGPT launch post, the Guardian GPT-2 article, the Project Lazarus and Shift
  adverts), real WARC/WAT/WET specimens, a real JSONL record, real tokenizer output for the
  same sentence across four models.
- **Real dataset items in their real format**: the GSM8K item with `<<48/4=12>>` and `#### 27`;
  the MATH item ending in `\boxed{\frac{3}{5}}`; an SFT record as JSON with `\\boxed{x = 5}`.
- **Documented pipelines**, named and cited: OpenMathInstruct-2 for synthetic math data, Code
  Llama (Llama 2 + 500B tokens) for continued pretraining.
- **The author's own work**: his Toloka crowdsourcing pipeline and Interspeech paper (workers
  banned for skipping too fast, quality checked by ASR word error rate, annotators skipping
  text in parentheses because the instructions never mentioned it), his hackathon robot video.
- **Current events with sources**: Anthropic's distillation disclosure, the leaked Claude Code
  anti-distillation flags, new model releases.

"Frontier" means the newest released models, checked on the day of writing. When he asked
whether the tokenization lecture was frontier and got Qwen3.6 and GLM-5.1, the reply was "why
not … qwen 3.8, glm 5.3 kimi k3? this are much newer". Verify names, versions, release dates
and numbers against the official source before they go into the lecture.

Generate the example instead of describing it. A block that only described three kinds of
answer to a prompt was replaced by the three answers written out in full, with the likely
ranking under them ("it's a better way to teach").

Where a real case does not exist and a constructed one is needed to show a calculation:

- the numbers must mean something and add up (he caught a column that did not sum to its 2B
  header, and a 0.5 that measured nothing);
- use recognisable anchors where possible ("model A is 80% on MATH-500 and model B is 82%");
- carry one example through the consecutive steps instead of inventing a new one per step;
- do not invent a course-long fictional project. The machine drafts thread "our multilingual
  technical assistant" through every lecture; remove it.

### Formulas

1. Before the formula: the concrete problem it solves, or the naive approach and why it fails.
   ("didnt I tell you abou the example that you should create on why are we doing this part?")
2. The formula, complete. Introduce intermediate quantities first if the formula uses them.
3. Immediately after: what every symbol means, in a sentence or a short list. Lecture 2 does
   this for the language-modelling loss, down to the conditioning bar and the minus sign.
4. After that, separately: a worked example with numbers. On slides he requires the example to
   be apart from the formula; keep the same separation in the text.
5. Where the idea is central to the lecture, go deep: derivation, gradients, why it works.
   ("for this lets go really deep … go deep technical with formulas")

### Depth and scope

- Lectures 1–2 are foundations: broad, built on events and real systems. From Lecture 3 on,
  "we need to get deep into the topic".
- The course is about data for AI. A lecture that drifted into optimizers and distributed
  training was questioned ("is it about the trainigna and not data for example?"), halved, then
  replaced.
- When something must be shortened, remove whole topics. Do not compress every topic.
- Do not repeat what an earlier lecture taught; he asked for a pass to "remove the redundant
  information and add some more techinical parts".
- Obvious process advice is not content. "this part 5 is kinda obvious stuff. that we need to
  fix things and test different things. but I would like to go more technical into what we
  should be testing like example for each of the cases and maybe why". Either make it specific
  (which test, on which input, what failure it catches) or cut it.
- There is no course-wide Armenian model. Armenian work (HyGPT, COPA, ArmBench-ASR, Toloka)
  appears as concrete case studies only.
- Quality bar, in his words: "the course that stanford will invite me to lecture".

### Leave these out unless asked

Studio, lab, interactive checkpoint, data–capability contract, quiz: he removed each of these
when he met one, in the text and on slides ("not sure what and why this is, lets remove thsi",
"no need for the lab today"). The practical part of the course is run separately.

*(Inferred)* The same goes for what the unreviewed drafts add in the same spirit: `<details>`
checkpoint boxes, "Practical checkpoint", "Check your understanding", a "90-minute route", a
"Prerequisites" paragraph.

## Structure

```
---
title: "Lecture N: Title in sentence case"      # add " (draft)" after N until published
order: <file number + 1>
description: "One sentence."
bibliography: ../references.bib
citeproc: true
format:
  html:
    minimal: true
    html-math-method: mathml
    title-block-style: none
    anchor-sections: false
    link-external-newwindow: true
execute:
  enabled: false
---

Two short paragraphs: what the subject is, and what this lecture covers.

## Learning objectives

By the end of this lecture, you should be able to:

1. verb-first objective;
2. verb-first objective;
…

## Part 1 — Name {#anchor}
### Section
…
## What to remember
## References
```

- Learning objectives: one numbered list, five to seven items, each starting with a verb
  (reconstruct, explain, describe, interpret, distinguish, classify). Replace the machine
  drafts' "**Objective.** / **Prerequisites.** / **Learning outcomes.** / **A 90-minute
  route.**" block with this list.
- Body: a long technical lecture is divided into three to five named parts, each an `##`
  heading with an anchor, with `###` sections inside. He asked for this when a lecture had good
  material but felt unstructured. Lectures 1 and 2 use topical `##` sections without "Part";
  either way keep heading depth shallow.
- Order follows the real pipeline or the logical dependency (pre-tokenization before BPE;
  shingles → Jaccard → cost → MinHash). Define the types first, then show how each is used.
- A technique gets the same arc each time: what it is → when it is used → a real example → how
  the training works → the risk → how the risk is handled.
- A section ends when its content ends. Lectures 1–2 sometimes close a section with one plain
  sentence stating the consequence; that is the most allowed.
- "What to remember": a numbered list, each item a bold one-sentence fact plus one supporting
  sentence. Update it whenever the body changes ("dont forget to update what to remember").
- "References": the heading only; Quarto fills it from the citations.
- Length follows content. Lectures 1–2 run about 5,000 and 6,500 words of prose with many
  figures. He asked for Lecture 5 to grow ("super technical … add a lot of explonation"), for
  Lecture 7 to lose its redundancy (it shrank by about 45%), and for the old Lecture 8 to be
  halved. Words spent on technical explanation and examples are welcome; words spent on recap,
  checklists and repetition are what he cuts.

## Citations and links

- Link the name of every paper, model, dataset, benchmark, product or announcement to its
  primary source at first mention, and put the citation token directly after the link:
  `[GSM8K](https://github.com/openai/grade-school-math) [@cobbe2021gsm8k]`. Never move the
  citation to the end of the sentence. Applies inside tables and captions too.
- Use the source's own title when you name an announcement ("Better language models and their
  implications", "GPT-2: 1.5B release") and make the title the link.
- A person mentioned for their work gets an asterisked handle note under the paragraph or
  figure, using the existing `{.paper-author-note}` block.
- Dates are exact: day and month for events, the public-availability date for releases.
- Add bibliographic entries to `content/references.bib`.
- A widely repeated claim that is false is handled by stating what the record shows ("no public
  primary source records him saying or posting that exact quote"), then the documented facts.

## Visuals

Default to prose, then a short example or code block, then a table, then a visual. The author
rejects decoration quickly ("this blocks are looking a lot like AI slop generated", "less vibe
coded rather then square boxes with round edges") and also rejects a weak visual where a good
one was possible ("you were able to build visually amazing stuff. this is not good").

- Reuse components that already exist in Lectures 1–2 and `app/globals.css` before making a new
  one: `sequence-example` (labelled monospace lines), `protocol-table`, `benchmark-specimens`,
  `rlhf-flow` (numbered steps), `preference-examples`, `source-screenshot` figures,
  `chart-caption`, `release-record`, `moment-list`, `model-example`, `data-type-matrix`,
  `paper-author-note`.
- The smallest change that makes the point. To show a wrong prediction, highlight one token in
  the existing monospace example; he threw out the card layout built for the same purpose.
- Model output, data records and prompts are shown in code blocks, consistently on both sides
  of a comparison.
- Tables never scroll sideways. If a table is too wide, restructure it (rows for one dimension,
  columns for the other; "use" before "example") or turn it into prose definitions.
- A process over time is a horizontal timeline, with step explanations as a list underneath,
  side processes drawn as branches and unknown future stages drawn transparent.
- Architecture diagrams follow the figure in the original paper, with the inactive part greyed
  out, or the illustrated style of published architecture figures (inputs, coloured modules,
  decoding stage, feedback path). A loop is drawn as a loop.
- Charts use one neutral colour and the accent only for the highlighted item. The explanation
  of a chart goes in its caption, not in a paragraph after it. Do not add a table repeating
  the chart, and do not add a paragraph restating what the chart shows.
- Charts use official or published data, labelled with its source. No overlapping labels, no
  cut-off names.
- Arrows are single clean arrows that touch what they connect and cross no label. If they
  cannot be drawn cleanly, use none.
- Real specimens beat schematic boxes: show a real forum thread, a real WARC record, a real
  chat template.
- One callout per lecture at most, for a point that deserves it (Lecture 1's "Preference is not
  truth").
- Interactive elements are frontend only, small, and tied to one idea the student can try: a
  benchmark item with the exact model prompt and a reveal, a minimal labelling screen, a
  next-token walkthrough. Add one only when asked or when the author's notes point to it.
- Generated figures come from a script in `scripts/` that writes SVG into `public/lecture-N/`,
  with any data it needs in `content/fixtures/`, so the figure can be regenerated and tested.

## Working from the author's notes

- Notes and voice dictation give the topic, the order and the examples he wants. Keep those.
  Rewrite the wording.
- Correct factual slips silently in the lecture and mention the meaningful ones briefly in
  chat. He called BART encoder-only; the lecture says what BART is, and the chat reply says the
  classification was corrected.
- When his recollection of an event is stronger than the record (the Llama 4 benchmarks, the
  GPT-2 "too scary" quote), verify, write what is documented, and tell him in chat what
  differed.
- When a comment is a question ("how much should we sample here?", "can it fail every time?"),
  the answer is written into the lecture as ordinary explanation: "not as an answer to my
  question, but rather just the natural explonation".
- When he says to answer in chat, answer in chat and leave the lecture alone.
- "remove" on a selected region means delete that region and nothing else. "remove this part,
  and give an example of when this fails" means both.
- A pasted replacement draft replaces the current lecture; first report what the current
  lecture has that the new draft lacks, and let him choose what to keep.

## Rewriting a machine-drafted lecture

Lectures 3–15 share a recognisable set of habits. Items 4–11 are things he removed or
complained about directly; items 1–3 are inferred from the standard of Lectures 1–2 and from
what he removed in the decks. Go through the lecture and deal with each one:

1. Story opening with an invented scenario, and the recurring fictional project.
2. The "Objective / Prerequisites / Learning outcomes / 90-minute route" block.
3. Slogan headings and bolded or block-quoted maxims.
4. Negations used to hedge or defend, and the disclaimer that follows each claim.
5. Sentences about the lecture, about other lectures, or about the example being illustrative.
6. `<details>` checkpoints, labs, practical checkpoints, "check your understanding".
7. Undefined terms and formulas whose symbols are not explained.
8. Constructed numbers where a published result or real artifact exists.
9. A flat run of fifteen to twenty `##` sections; regroup into three to five parts.
10. Checklists, audit lists and process advice with no technical content.
11. Material another lecture already teaches.

Keep the topic, the technical substance, the correct derivations and the references. Then add
what the machine drafts lack: real examples, figures of real things, the explanation after each
formula. Tell the author in chat which sections you removed and why, so nothing disappears
silently; when a deck exists, say which slides lost their source text.

## Build, status and sync

- Edit `content/lectures/*.qmd` only. Never edit `app/generated/*.ts`.
- `npm run content:render`, then `npm run build`. The project needs Node 22 or newer; if Quarto
  is missing run `npm run setup:quarto`.
- Run `python3 .claude/skills/create-lecture/scripts/lint_lecture.py content/lectures/lecture-N.qmd`.
  It lists the habits above by line. Structural checks (draft block, checkpoints, cross-lecture
  pointers, disclaimers, unexplained formulas) should reach zero; the negation list is for
  reading through, since some contrasts are legitimate. `--summary` over all lectures shows
  where a lecture stands against Lectures 1–2.
- Run the content tests that cover the lecture, for example
  `node --test tests/future-lectures.test.mjs tests/presentation-chrome.test.mjs`. That file
  still holds assertions written for the machine drafts: a `<details>` checkpoint required in
  files 9 and up, a minimum word count, a `question` slide in unreviewed decks, at least 25
  slides. When a rewrite removes one of these on purpose, change the assertion for that lecture
  and say so, as was done for Lectures 5–9.
- Look at the rendered page at desktop and phone width: nothing overflows, no table scrolls
  sideways, labels do not collide. Three things go wrong often:
  - Quarto prints an image's alt text as a visible caption, glued to the next paragraph. For a
    diagram that the surrounding text already explains, write
    `![](lecture-N/name.svg){#id fig-alt="…"}` so the description stays in the alt attribute.
  - `.protocol-table` gives every column the same width and breaks long words. Put the numbers
    in columns and the series in rows (budgets or epochs down the side, metrics across the
    top), and keep row labels short.
  - A code line longer than about 80 characters runs out of its block. Shorten the example,
    or use the `.sft-record` class (` ```{.json .sft-record}`) to wrap a long record.
- A rewrite kept beside the original (as Lecture 9.1 beside Lecture 9) is a new file such as
  `lecture-9-1.qmd`, appended to the end of `lecturePages` in `app/page.tsx` and placed in the
  sidebar by hand. Do not insert it in the middle: an entry's index in `lecturePages` is used
  as the lecture's file number for decks, URLs and file names.
- When the title changes, change it in the QMD `title:`, in `lecturePages` in `app/page.tsx`,
  and in `content/lectures/curriculum.qmd`.
- A lecture is marked "(draft)" in its title, in navigation and in the curriculum until the
  author says to publish it. Do not remove the label on your own.
- If the lecture has a deck (`app/Lecture{1,2,3}Presentation.tsx` or
  `app/future-decks/lecture-N.ts`), every example added to, renamed in or removed from the text
  is mirrored there, and the reverse. Use the `create-presentation` skill for the deck.
- Everything stays local. Commit, push, or deploy to production only when he asks for it in
  that message.

## Final check

- Could each sentence appear in Lecture 1 without standing out?
- Is every term defined at first use, and every symbol explained after its formula?
- Does every claim about a real system carry a link to its source, with the citation directly
  after the link?
- Is each example real, or if constructed, do its numbers mean something and add up?
- Is there any sentence about the lecture itself, another lecture, the author, or an example
  being illustrative? Delete it.
- Any slogan, dramatic heading, closing catchphrase, or negation that only hedges or defends?
  Rewrite it as a fact.
- Any lab, checkpoint, studio or quiz nobody asked for? Remove it.
- Does "What to remember" match the body? Does the deck match the text?
- Did render and build pass, and did the work stay local?
- Does the chat reply list the factual corrections and the removed sections, briefly?

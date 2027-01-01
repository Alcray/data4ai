---
name: create-presentation
description: >
  Build or rewrite the in-browser slide deck ("Present lecture" mode) for a Data for AI lecture
  in this repository, in the author's own style: slides that support the speaker, plain
  scientific titles, one idea per slide, real examples and diagrams instead of bullet text,
  formulas with every term explained. Use it whenever the user asks for a presentation, deck or
  slides for a lecture, asks to update, shorten, restructure or clean up a deck, dictates a
  slide-by-slide story, or leaves review comments on slides — even if they only say "make the
  presentation for lecture N" or "same style as lecture 1". The deck is a web presentation, not
  a PowerPoint file.
---

# Create or rewrite a lecture presentation (Data for AI)

The author teaches from these decks. He reviewed the decks for Lectures 1–9 slide by slide and
removed, replaced or redrew most of what the models first produced. This skill records those
decisions so a new or rewritten deck starts close to what he keeps.

Almost every rule below comes from a correction he made. The quotes are in
`references/feedback-log.md`; open it when a rule is unclear. Where a rule extends his
corrections to something he has not reviewed it is marked *(inferred)*; if he contradicts one,
his word wins and the skill should be updated. The files, slide kinds and commands are in
`references/deck-mechanics.md`; read it before touching code.

## What a presentation is here

- It is the browser deck inside the course site (reveal.js, opened with **Present lecture** or
  `?lecture=N&mode=presentation`). When he asked for "a presentation in the same style as the
  previous lectures" and got a PPTX: "why did you make pptx? didnt you check how the lectures
  were for the lecture 1 and 2?" Produce a PowerPoint only when he asks for one by name.
- "the slides are to support speaker, not to speak for me." The chapter holds the prose. The
  speaker notes hold what he will say. The slide holds what the room needs to look at: an
  example, a diagram, a formula, a table, a screenshot, a few words.
- The chapter (`content/lectures/lecture-N.qmd`) is the source of truth. The deck follows its
  order and uses its examples, numbers and figures. His first complaint about the first deck:
  "It seems that it is not following the flow of the original article? … there are parts that
  we have missed and parts where the presentation does stuff that is not there".

## Before building

1. Read the chapter end to end. List its parts, its examples, its figures and its formulas.
2. Read `references/deck-mechanics.md`, then look at the most recently refined deck
   (`app/future-decks/lecture-10.ts`, displayed as Lecture 9) and at
   `app/Lecture1Presentation.tsx` for the reference look.
3. If he has dictated a story ("first I want an introduction slide … then …"), that outline is
   the deck. Build it in his order, split his steps into more slides where needed, and report
   in chat which chapter topics his outline did not mention. Do not add those silently.
4. If the chapter is still a machine draft, expect that much of it should not reach the slides
   (see "What does not get a slide"). If the chapter needs rewriting first, say so and use the
   `create-lecture` skill.

## The four rules he wrote down

Stated as a list when he asked for the Lecture 8 and 9 decks, and repeated since:

> Do not use any subtitles
> Do not use Paphos tytles, only scientific and simple sentences.
> Do not use examples in the formula slides
> Always in the slides with formulas give break down of the terms, what they mean

("Paphos" is pathos: dramatic, slogan-like wording.) The sections below expand these.

## Text on slides

- **No subtitles.** Not on the title slide, not on part dividers, not under slide titles, not
  as grey secondary lines. Removed examples: "From BPE to released-model tokenizers and exact
  training tensors.", "The page looked clean. The equation disappeared.", "Choose the
  objective. Measure the exposure. Spend the compute.", the "gray subtitles that are hard to
  read".
- **Titles are plain.** A title names the topic or states a fact in simple scientific words:
  "The ChatGPT moment", "Position bias in a published evaluator experiment", "CPT continues
  next-token training on new data", "Code Llama continues training from Llama 2", "Domain
  training can cause forgetting". Prefer the chapter's own section heading. *(Inferred)* titles
  in the unreviewed decks such as "Two fluent answers. One important difference." or "Make the
  rubric survive disagreement" are the "pathos" he means and should be rewritten the same way.
- **No catchphrases.** He listed them when removing them from the Lecture 1 deck: "From corpus
  construction to release—and back again.", "A graph, not an assembly line — every stage feeds
  back.", "The interface was the discontinuity.", "Release together—or in stages?". And from
  Lecture 3: "A random sample from a narrow frame is still narrow." — "remove this, and all the
  other 'catch phrases' like this that come after the main content on the slides". No closing
  line that sums up the slide.
- **No caption strips, tags or footers that restate the slide.** Removed: "Sequence positions
  supply the targets", "Prompt: context · Entire response: training target", "No student-side
  RL", "Teacher-generated demonstrations", repeated section footers.
- **No disclaimers on slides.** Removed: "Schematic interface, not a reproduced hidden task.",
  "These are exposed teaching records. Do not reuse them as held-out evidence…", "Toy example".
  Put the qualification in the speaker notes.
- **Text is fragments.** Three to eight words per line. Sentences go to the notes.
- **If you are unsure whether a phrase belongs on a slide, ask him.** ("if you are unsure about
  the phrase first ask")

## Structure

- **Title slide:** course kicker, lecture title, navigation hint. No subtitle, no tagline, no
  topic tags. (Lecture 1 also shows the provider logos, which he asked to keep.)
- **No outline slide, no "running example" slide, no opening question slide.** He removed all
  three. The deck starts with the Part 1 divider or the first content slide.
- **Parts:** the deck has the chapter's three to five parts, each introduced by a full-screen
  divider with big plain words: "Part 2 — Continued pretraining", "Decontamination",
  "Privacy-Oriented Processing". Nothing else on the divider.
- **One idea per slide.** A list of four layers is four slides, one per layer. Three masks are
  three slides. He would rather click than read: "each layer has to be, like, a separate
  slide… and then with the voice I will say…".
- **Order follows the real pipeline and the logical dependency.** Pre-tokenization comes before
  BPE; shingles before Jaccard before the cost of comparing before MinHash. Define each term on
  its own slide before the diagram that uses all of them ("you came to this without showing on
  the slides the aquisition frame … make the presentation explonatory").
- **Length:** after his cuts the decks hold 30–45 slides for a 90-minute lecture (Lecture 5:
  63 → 40; Lecture 6: 60 → 44; Lecture 7: 38 → 30; Lecture 8: 50 → 39) and about 25 for a
  35–40 minute one. First drafts of 47–63 slides were all cut.

## Explanatory, but through examples

Two of his instructions bound every deck. For Lecture 3: "can you please in general make the
presentation explonatory? this is for a lecture" and "for every time there is an example,
please show it". For Lectures 4–9: "useless slide", "random slide" and "remove" on about ninety
slides. Both hold at once. A slide earns its place by showing something: a term the next slide
depends on, an example, a figure, a formula with its legend, a real artifact. It loses its
place when it only asserts something.

## The story of a section

The flow he dictated for deduplication is the template for any method:

1. **Where we are.** One slide placing this step in the pipeline.
2. **Why it matters,** shown with a concrete case and numbers. ("codebases documentwise are
   like 30% but tokenwise are for example 60% lets show this table")
3. **The first idea anyone would have,** as its own slide (compare every pair; concatenate
   everything and cut it into pieces).
4. **What is wrong with it,** with the number (n² comparisons; how long that takes).
5. **The next obvious fix** and what it is in general terms, without internals nobody needs
   ("not going deeply inside how this hashing … works").
6. **The problems of that fix.**
7. **The method,** shown visually on one concrete example, step by step.
8. Then the next method, the same way.

For a technique (CPT, SFT, LoRA) the arc is: what it is → when it is used → a real example
(Code Llama; OpenMathInstruct-2) → how the training works → the risk → fixing the evaluation
before training → how the risk is reduced.

To place a lecture's scope, one diagram is enough: for Lecture 9 a tree with "how to make the
model better" at the top, prompting techniques on one side and the training techniques the
lecture covers on the other.

## Examples

- **Every example in the chapter gets a slide, right after its concept.** "in general, for
  every time there is an example, please show it"; "this examples should be in the slides".
- **Examples replace definitions and abstractions.** "instead of all this words, lets bring few
  specific examples on this slide"; "build this slide in terms of example rether the n
  technique names. completly remove the technique names". A privacy-scope slide became an
  e-mail before and after masking; a verification slide became the 40 L and 100 L problems
  that look alike to a vector search.
- **Real over constructed.** Real tokenizer output for the same sentence across four models
  ("is this the real tokenizer outputs of this models? if no, lets use real"); real chat
  templates per provider; screenshots of the real post, advert or leaked flag in place of an
  evidence table; a real Reddit thread in place of a drawn forum; a public ARC-AGI-3 replay;
  the newest released models. His own Toloka pipeline where it fits.
- **An example that builds intuition.** "very bad example like show that visually perplexity 2
  is like choosing from 2 words, the 10 is from 10".
- **One example carried forward.** After a formula: "give me example after this slide"; on the
  next formula: "continue the previous example here". Use the same sentence, the same problem,
  the same two models across consecutive slides.
- **A simple idea is shown by its example first,** then the difference in plain words, then the
  formula. ("This is super simple term that for some reason we are making super hard.")
- **A trade-off becomes a numeric decision.** Three vocabulary sizes with their token counts on
  held-out text, and the observation that the last step gains little.
- **Records look like records.** JSONL as separate readable blocks, the SFT example as the JSON
  the model sees, math answers in `\boxed{}`, problem and model answer visibly separated.
- **Numbers add up** and every number on a slide can be explained by the speaker.

## Formula slides

1. The slide before it motivates the formula with a concrete case or the naive approach.
2. The formula slide shows the complete formula, a Term / Meaning legend for every symbol, and
   one plain sentence saying what it computes. Nothing is dropped to make room ("where did the
   rest of the formula go?").
3. No example on the formula slide. "the example that gives us 0.63 is a … example, remove from
   here and move to the next slide".
4. The next slide is the worked example, visual where possible (token probabilities → losses →
   total; two versus ten equally likely words for perplexity).
5. If the formula needs an intermediate quantity, that gets its own slide first ("before this
   formula, give me hte formula where something ecuals Ti/Di").
6. A formula he did not ask for and that the room does not need (a loss with its mask and
   denominator, a derivation of why the estimator works) is left in the chapter.

He asked for term explanations five separate times in one deck. Check every formula slide for
a legend before showing him anything.

## Visuals

- **Show what happens to the thing.** Stage names in a row are not a diagram. "01 Normalize 02
  Pre-tokenize 03 Segment…" became the same text changing at each stage. Token boxes, coloured
  merges, a window sliding over five words, a graph with three nodes and two policies.
- **Algorithms step by step,** one slide per step: fill the hash map, build the inverted index,
  create token 256, replace, update the neighbours.
- **Architecture as a schema:** what goes in, what each module does, what comes out, in the
  style of a figure from a paper — illustrated inputs, coloured numbered modules, internal
  blocks, the decoding stage, the feedback path. One slide per model family. He rejected plain
  labelled boxes for this ("this is the style of shema and icons I was talking about").
- **A loop is drawn as a loop,** a pipeline as a pipeline, a tree as a tree.
- **Text-point slides become visuals.** "you have a lot of slides … that has like 4 textual
  points, we dont need this to be like that. lets add visual showing." A slide of three or
  four text fragments is the weakest kind; replace it with a diagram or an example, or delete
  it.
- **Little text inside a figure.** No caption under it, no side annotations, no summary line.
  He removed them region by region from the generated SVGs.
- **Reuse the chapter's figure,** in the same style, sized for the slide. Do not redraw the
  lecture's chart in a different look; make it respond to its container.
- **Screenshots are real** and link to their source in the slide footer.
- **Arrows connect what they point at,** use small heads, and cross no text. "the arrows are
  overlaping here"; "please fix the arrows"; "can we please also fix the arrows?"
- **Nothing overflows or collides** at the size he presents at. Check several viewport sizes.
- **Look:** white background, the course violet `#7253ED` as the only accent, dark ink text,
  hairline borders, monospace for records and code. No decorative shapes, emoji or gradients.

## What does not get a slide

The chapter keeps this material; the deck does not. Each line is something he removed, usually
with "useless slide", "random slide", "no need" or just "remove":

- statement slides: a claim as the title and text fragments restating the chapter. Many of the
  roughly ninety removed slides were cautions titled "X is not Y", "X does not Y", "X must Y" or
  "X needs Y" ("A tokenizer is not just a vocabulary file", "EOS does not isolate documents",
  "Audit removals, not only retained data"); the appendix of `references/feedback-log.md` lists
  them. What decided it was the body, not the grammar of the title: he kept "Near-duplicate
  links are not transitive" and "Added IDs are not extra BPE merges" because each slide is a
  figure that shows the point. A caution with nothing to look at goes;
- derivations and proofs of why a method works;
- edge cases, policy alternatives, "X needs a separate policy", "how many is enough";
- audit, reporting, data-model and regression-test slides;
- generic workflow slides that apply to any training run ("it shares the actual basics that is
  happening everywhere");
- experiment-design slides (a factorial comparison, its cost, its interpretation);
- quiz and question slides with a reveal;
- lab, studio and exercise slides;
- "What to remember" and other wrap-ups;
- side methods beyond the main one: collapse them into a single "Other techniques" slide;
- code nobody will discuss in class; show the effect instead ("just lets show what erorr the
  ocr can bring"). Code stays when he will walk through it, and a claim can become three lines
  of code ("lets put a def python function here with returning an empty string");
- several slides on one point: merge them ("replace all the slides about this tool calling …
  to one slide, that will simply show that we mask the tool call results");
- obvious advice. Either make it technical with a concrete case or leave the part out.

When he asks for more on a slide ("elaborate on this idea, its too hard written here", "lets
add more explonation to this slide"), add a concrete example on the next slide or a short
plain explanation. Do not add a paragraph.

A reading exercise is the exception to "few words": the prompt alone fills the screen, because
the class reads it together.

## Speaker notes

Every slide has notes: two to four sentences he can say, with the facts, numbers and
qualifications that were kept off the slide. Notes are where "this is what we already did for
deduplication" lives.

## Updating an existing deck

- Change what was asked. Keep everything else, including slide order and count. After one
  update: "wait, previously it was 77 pages, now 40, did you trim anything?" Report additions
  and removals with counts.
- "remove" on a slide deletes that slide; "remove this text" deletes that text and keeps the
  slide. Removing a slide does not remove the chapter passage, unless he says the text is bad
  too.
- New content on a slide goes into the chapter as well, and a rename happens in both ("add to
  the presentaiton and to the lecture if it's missing from there"). The chapter and the deck
  never disagree.
- When he sends a reference image or sketch, match it. "this slide is super shitty one this
  example that I gave you are much better."
- When he asks a question ("are you sure here we have used correct one?"), check the source
  and answer in chat. When he says "answer me inside the chat, not inside the slides", nothing
  goes on a slide.
- Slide-to-text links: each slide carries the anchor of the passage it comes from, so "Go to
  text" opens and highlights that passage and "Back to slides" returns to the same slide.
  Reopening a deck resumes at the slide he left.

## Verify

1. `npm run content:render` if the chapter changed, then `npm run build` (Node 22+).
2. `node .claude/skills/create-presentation/scripts/lint_deck.mjs N` (file number) for the
   data-driven decks. It flags quiz slides, text-point slides, formula slides without a legend
   or with an example on them, runs of formulas with no example between, cautions and questions
   as titles, and long on-slide text. `--summary 4 5 … 16` compares decks; the ones he reviewed
   (files 5–10) are at or near zero for quiz, text-point and missing-legend findings.
3. `node --test tests/future-lectures.test.mjs tests/presentation-chrome.test.mjs` plus any
   lecture-specific test. That file still holds assertions written for the machine drafts (a
   `question` slide required in unreviewed decks, at least 25 slides). When you remove those on
   purpose, change the assertion for that lecture and say so.
4. Open the deck and look at every slide at two or more window sizes, including the size he
   uses: no overflow, no clipped heading, no colliding text, arrows attached, images loaded
   (bump the image revision if a regenerated SVG is cached).
5. Check each formula slide for its legend, each example for its arithmetic, each real output
   against its source.
6. Check overview, full screen, slide URLs, and resume position still work.
7. Keep it local. The draft label stays until he says to publish; deploying to production
   happens only when he asks in that message.

## Final check

- Does the deck follow the chapter's order, with every chapter example present?
- Any subtitle, catchphrase, dramatic title, caption strip, tag or on-slide disclaimer?
- Does every formula slide have a term legend and no example? Is the example on the next slide?
- Is any slide only a title and three or four text fragments? Turn it into a visual or cut it.
- Is each part introduced by a plain divider? Is there one idea per slide?
- Any quiz, lab, outline, wrap-up, derivation, audit or generic-workflow slide? Remove it.
- Are examples real where real ones exist, and do the numbers add up?
- Do the notes carry what the slide leaves out?
- Did you tell him what was added, what was removed, and which chapter topics have no slide?

# Presentation feedback log

Distilled from the author's Codex chat history for this course (Sep–Nov 2026). Each entry is
something the author asked for, rejected, or corrected, with a short quote so the reason is
not lost. `SKILL.md` states the rules; this file is the evidence behind them.

Quotes are verbatim, typos included, so they can be searched in the original transcripts; "…"
marks omitted words. The transcripts are the Codex session logs under `~/.codex/sessions/` and
`~/.codex/archived_sessions/` whose working directory is this repository (the threads named
"Main lectures" and "Presentaitons" hold most of it).

## Format

- **A presentation is the in-browser deck, never a PPTX.** Asked for "a presentation in the same
  style as the previous lectures", the agent built a PowerPoint. "why did you make pptx? didnt
  you check how the lectures were for the lecture 1 and 2?" (2026-09-18)

## Lecture 1 deck (2026-09-04) — the first web deck

- **Slides support the speaker.** "the slides are to support speaker, not to speak for me."
- **Follow the article.** "I dont really like how the presentation is structured. It seems that
  it is not following the flow of the original article? … there are parts that we have missed
  and parts where the presentation does stuff that is not there?" (The agent had reused the old
  PPTX builder's story instead of the chapter's.)
- **Catchphrases named and removed.** "most importatnly remove the 'catch phrases' that you put,
  like *From corpus construction to release—and back again.* / *A graph, not an assembly line —
  every stage feeds back.* / *The interface was the discontinuity.* / *Task · format · audience
  · constraints — in ordinary language.* / *Release together—or in stages?* etc etc. if you are
  unsure about the phrase first ask".
- **Studio slide.** "I think we need to remove this slide completly nothing important".
- **Layout.** "the user text and prompt is a bit cluttered, plesae move it a bit lower"; "the
  arrows are overlaping here"; "lets have a bit more separation on what is the problme and what
  is the model answer"; "lets move this text a bit down".
- **Interactive where the chapter is.** Preference ranking: "make it interactive way, so that
  this could be chosen".
- **Keep facts current, in both places.** "actually a new version has just relesaed"; "the most
  important player is nvidia with nemotron add to the presentaiton and to the lecture if it's
  missing from there".
- **Reuse the chapter's chart, same style, fitted to the slide.** "this one looks really bad.
  can you like really take what we have in the main lecture and turn it into like a graph that
  will widen and compact the timeline based on the size where it is located … keeping like
  everything exactly like the style there is on the main".
- **Logos on the title slide** (Lecture 1): "can we add back the logos of the companies here? I
  loved them".
- **Overview and full screen must work; a deck resumes where he left it.** "so in lecture 1,
  the present was continuting from teh place I have exitedl. but in lecture 2, it starts form
  the beginign".

## Lecture 2 deck (2026-09-11/12)

- **Preserve the chapter's build-up.** "I dont like this, and the next slide. they are kinda
  missing the point of the question we should ask … can you try to preserve the original
  structure, that we start with origin and supervision, then we provide the examples, it could
  be like the table, then we intorduce the modalikty and the other thing".
- **Records as the model sees them.** "can you put here like how realy the assistant would
  work? like the output, including the answer that is usually in boxed"; then "this looks
  extremly inconsistent. lets maybe have the json format, the way that the actual models see";
  "can you visually show this as separate blocks so that it's readable"; "show me after this
  slide an example of a jsonl file".
- **Caption strips removed.** "Sequence positions supply the targets", "Prompt: context · Entire
  response: training target", "Manifest: owner · version · schema · license · …": "remove".
- **Tags removed.** "No student-side RL", "Teacher-generated demonstrations": "remove".
- **Disclaimers removed.** "Schematic interface, not a reproduced hidden task. …": "remove
  this"; "These are exposed teaching records. Do not reuse them as held-out evidence…": "remove
  this"; protocol card: "remove this, but like only in presentation to keep the simplified
  mod".
- **Examples for abstract steps, in slide and chapter.** "can we in this slide and in the
  lecture itself give example of this points".
- **Screenshots instead of an evidence table.** "lets better include the screenshots of dario
  amadei claiming that anthropic is getting distilled and also the screenshots of the system
  prompts of when claude code was licked … show me visuall images here"; adverts of the company
  buying closed startups' data and of the free-cleaning-for-video service.
- **One problem, several roles.** "show the example of the problem and the solution on the
  left, and on the right show this short worded usecases".
- **The labeller's view.** "redesign this, so that we see as lablers this, not as admins. and
  then on the next slide … 3 questions, 3 lablers for each and visually show when they puted
  the same stuff or different".
- **Attribute each number.** "on the right was the gpt report from the openai, on the left was
  the test results by the arc agi team and make the text more beautifull here, they are
  colliding".
- **Core idea only.** "lets remove the text about soft targets preserve information, and the
  asnwers, reasoning traces etc etc. keep only the core idea"; align the boxes.
- **A result as a pipeline.** "lets build a visual pipelin, show the qwen 2.5 base, then shot
  the sft and in the sft is coming the data part … then … the comparison with the bigger model".
- **Abstract ending replaced with paper-backed cases.** "the final slides seems irrelevant to
  the ful lecture and are quit abstract. can we in a real exapmle fo papers that you will
  google, show that there are cases where you dont need to use the llm?"

## Lecture 3 deck (2026-09-18/19)

- **Do not trim on update.** "wait, previously it was 77 pages, now 40, did you trim anything?"
- **Title slide.** "can you remove this text that says a corputs is an inspectable etc and teh
  tags? the population, frame etc etc".
- **Question slide.** "Check the reasoning—not the vocabulary": "remove this slide".
- **Every example shown.** "I believe there is an example in the text. can you please show that
  example after this slide? in general, for every time there is an example, please show it".
- **Explanatory order.** "you came to this without showing on the slides the aquisition fram,e
  aquisition other stuff etc etc. can you please in general make the presentation explonatory?
  this is for a lecture".
- **Closing catchphrases.** "A random sample from a narrow frame is still narrow.": "remove
  this, and all the other 'catch phrases' like this that come after the main content on the
  slides".

## Lecture 4 deck (2026-10-02/03)

- **Deck follows the lecture's 4–5 parts.** After restructuring the text: "make the same thing
  for the presentation" → clickable outline, section-divider slides, current-part label.
- **Every slide maps to its passage.** "manually … map each slide to the text it is about. so
  that while learning myslef to teach, I can click near overview goto text and it will open the
  part that this slide is about". Then: "I wasnt with a highlighter visually highlight which
  exact text. and when I go back to slides, I want to to continue from the place I have left".
- **Examples from the text must be on the slides.** "I want you to give me example from each of
  this types and most importantly this examples should be in the slides".
- **"Useless slide, lets remove"** (said about ten slides in one review). The removed slides
  were statement slides: a claim in the title plus bullets restating the chapter ("A useful
  speech f…", "WER measures disa…", "A page becomes te…", "Every block survi…", "Agreement…").
- **No lab slides.** "no need for the lab today".
- **Code only when the class will discuss it.** "I think no need in this code"; "no need in this
  code here. just lets show what erorr the ocr can bring". But a claim can become code: "lets
  put a def python function here with returning an empty string".
- **Examples instead of definitions.** "instead of all this words, lets bring few specific
  examples on this slide. because reallyu the definition of normalization is up to the one who
  does it. for example lets have from a number to armenian text and some kinda of unicode
  normalization".
- **Build up before the punchline.** "before thsi slide, lets actually show examples of an
  idempotent normalization and non idempotent … visually. and then we will come to this slide".
- **Reading slides.** "for this slide, I want you to actually keep only the reading promp on
  the full screen, we will read in the class".
- **Unclear slide → show the artifact.** "I am not sure what thsi slide is about. lets better
  show an html text, that has in the heading all this. and then comes the etraction code".
- **Too dense or too cryptic.** "elaborate on this idea, its too hard written here, give an
  example in the next slide, that is readable from the slide"; "this slide is not beautifull
  and in formuals. give a bit more explonation here"; "lets add more explonation to this slide".
- **Show real labels.** "lets for this slide better show the code lables that we have in the
  text, so that it's visually more shown".
- **Real screenshots over drawings.** "lets use some better formums, something from a reddit …
  where it has subredits and threads"; "can we do this with actuall screenshots?"

## Lecture 5 deck (2026-10-09/10) — the author dictates the story

- **The author gives the flow; the agent builds it and reports what the outline missed.** "I am
  going to give you what I want it to be about, you are going ot build this slides. If I
  accidentally miss some stuff in teh slides, that is actually present in the lecture, pelase
  let me know".
- **Story shape he dictated for deduplication:** intro slide (where we are in the pipeline) →
  why it matters ("It's obvious, but…") → the simplest algorithm (compare everything) → its cost
  (n², "insanely long") → the obvious fix (SHA-256; "not going deeply inside how this hashing …
  works, but in general explaining what is the hash, how the hash tables work") → the problems
  of that fix → shingling "with a concrete example, concretely visually show" → next method.
  Each step is a separate slide; "you can break the slides down even more. I'm just saying, in
  general, the flow, the story".
- **Mass removals** of derivation, policy, edge-case and audit slides ("remove" ×40+ over the
  session): "Canonicalization changes the equality relation", "A digest key and a hash-table
  slot have different roles", "Why a matching minimum estimates overlap" (derivation), "How
  many coordinates are enough?", "Short documents need a separate policy", "Choosing a
  representative is a modeling decision", rolling hashes, winnowing, "Decontamination cannot
  prove independence", "False positives are not harmless", "Deduplication is not a privacy
  guarantee", "What to remember", lab, incremental costs, audit slides, "One record through
  Lecture 5". The chapter keeps this material; the deck does not. The deck went 63 → 40 slides.
- **Random slide → one concrete computation.** "this is some random slide, lets instead just
  calculate teh On speed of hashing. like is hashing algoritm O1?"
- **Keep it simple.** "I think here we can just show that its slow. like no need to introduce
  the hash sets".
- **Logical order matters.** "I am not sure that logically in the lecture after this shingling
  comes jackard"; then the fixed order shingles → Jaccard → worked example → cost → MinHash.
- **Visual worked examples are the best slides.** "I really loved how you showed the
  shingling"; MinHash "we also need to show visually"; clustering: "lets again show some visual
  graph like this so that we can explain different policies".
- **His reference sketches win.** "this slide is super shitty one this example that I gave you
  are much better".
- **Big divider slides for each major part.** "lets have a separate slide with big words saying
  decontomination"; "put the big sign of that part as well"; renamed to "Privacy-Oriented
  Processing".
- **One slide per layer/idea; the voice carries the rest.** "each layer has to be, like, a
  separate slide … and then with the voice I will say that this is actually what we have done
  for the previous"; "just few examples and I will with words explain students what this is
  about".
- **Captions and side text on diagrams removed** ("remove" on six text regions inside the
  decontamination SVGs, then the bottom caption).
- **Examples replace abstractions.** "instead of this slide, lets have this example with an
  email. and then another example, where we have one persons name"; "instead of thsi, lets have
  2 example of a problem with 40l and a 100 liter"; "instead of this slide lets show examples
  of sensitive data remove. that is maskin, synthetic data. document removal, sentence removal".
- **A formula slide when he asks for one.** "add this bm25 tf/idf explonation after the layer 3
  in 1 slide. give the tf and idf formulas as well".

## Lecture 6 deck (2026-10-13/17)

- **Frontier means the newest releases.** "is my tokenization lecture here a frontire? … what the
  new china models actually used"; then "why them? why not qwen next, qwen 3.8, glm 5.3 kimi
  k3? this are much newer".
- **No subtitle on the title slide.** "remove this subtitle".
- **No "running example / question" opener.** "we dont need this slide, lets remove" → replaced
  "with visual on the text with colorful token breaking down to get to the model".
- **Stage names are not enough; show the text changing.** On "01 Normalize 02 Pre-tokenize 03
  Segment 04 Assign IDs 05 Decode": "can we this one actually visually also show what is
  happeninng to the text".
- **Examples, not technique names.** "remove all the subtitles etc and lets build this slide in
  terms of example rether the n technique names. completly remove the technique names"; "here
  remove the subtitles".
- **"a random slide, remove this"** (twice): "A tokenizer is not just a vocabulary file",
  "A round trip can change the…".
- **Same example across models.** "visually show on the next slide on the same sentence example
  how differnt models are breaking this down"; "is this the real tokenizer outputs of this
  models? if no, lets use real".
- **Algorithms shown step by step.** "lets show byte level BPE visually step by step, with
  colored tokens and how the most frequent pairs are merged, so students can actually see how
  it works"; "lets break down this, start the hashmap. we move through sentences, put the ab to
  hash table, the the ba etc etc. then we create a new token with id 256 with ab …".
- **Primitive facts first.** "lets show that the english letter is 1 byte, the russin is 2 and
  hten a china hierogliph".
- **A table gets a follow-up example slide.** After the inventory table: "show on the next
  slide the example of why the loaded IDs can be more, for example <thinking> </thinking>".
- **Plain part dividers.** "lets put a big plane slide saying part 2"; "please add this big
  part 2 part 3 part 4 part 5 and part 6".
- **Order follows the real pipeline.** "this pre tokenization should be before the … bpe
  explonation".
- **Side methods collapse into one slide.** WordPiece, Unigram DP, adaptive byte patches: "no
  need, remove"; one overview renamed "some othe rtokenization techiniques".
- **A trade-off becomes a numeric decision.** "remove this slide, and actually show the exact
  example of 3 bpe examples 100k documents, with 32k, 64k, and 128k … 50 mln toknes / 40 mln /
  38 mln … from 40 to 38 is not a big gain"; "here also lets build an numeric example. 100 gb
  data. english is 80%, spanish 15% code 5 … variant A … B".
- **He re-scopes a part by listing its slides.** "we will speak about special tokens for
  borders, start end system promt etc. then qwen kimi, glm deepseek chat shablons, then the
  thinking and tool call tokens and then in the last slide of this section how the images are
  handled"; "in the end of this part, lets show a big picture how the images work … visually".
- **One slide per mask.** "for loos mask, peding masks, and position ids for each of them
  create a new slide"; packing: "show this visually as well".
- **Formula and quiz slides removed.** "Write the loss with its mask and denominator": "remove
  this part"; "lets completly remove this last part, seems not usefull".
- **No "toy example" label; arrows must be right.** "remove teh saying that says toy example,
  and please fix the arrows".
- **Text on visuals trimmed** ("remove this text" on many regions of the generated SVGs).
- **Real templates must be exact.** "are you sure here we have used correct one? like we have
  closed the /think token withotu opening it?"

## Lecture 7 deck (2026-10-17/24)

- **Part dividers first.** "same way we did for lecture 6, lets first devide into big classes
  havign actually slides showing that the next part came".
- **No subtitles, anywhere.** On the title slide line "The page looked clean. The equation
  disappeared.": "remove this and all subtitles". On "Choose the objective. Measure the
  exposure. Spend the compute.": "remove this and all the other subtitles".
- **No outline slide.** Lecture 4's "OUTLINE" slide: "remove this slide".
- **Open with the real-life problem.** "lets replace this slide, with this life example of the
  problem we are tyring to solve we have differetn type of documents, like codebases
  documentwise are like 30% but tokenwise are for example 60% lets show this table here".
- **The naive approach comes before the formula.** "before this formula, lets add an example of
  intuitive first thing that comes to our mind. which is just combining everythign into like 2
  documents, and then cut into pices … highlight that there are 2 approaches here".
- **Every formula gets its terms explained** (asked five times, with rising irritation): "lets
  here explain what each of the terms mean"; "please exmplain the terms here as well"; "dude,
  here is a slide that does not have explonation etc etc please for all the formulas actually
  … explain the names".
- **Do not shrink a formula to make room.** "where did the rest of the formula go?"
- **Example is visually separate from the formula, then on its own slide.** "lets separate the
  example here from the main formulavisually"; "the example that gives us 0.63 is a … example,
  remove from here and move to the next slide".
- **Motivation before method.** "didnt I tell you abou the example that you should create on
  why are we doing this part?"; "as in the previous one, give exmaple on why this is needed".
- **Intermediate definitions.** "before this formula, give me hte formula where something
  ecuals Ti/Di".
- **Numbers must add up.** "the sum of targets in the 2b column does not add up to 2b."
- **Quiz slides removed** ("Ninety pe…": "lets remove this"); unneeded loss comparison removed
  ("its not needed"); whole Part 4 removed from the deck while the chapter kept it.
- **Names of approaches must be exact.** He renamed the three sampling approaches twice until
  the labels matched what each one does.

## The four slide rules (2026-10-25, stated as a list for Lectures 8–9)

> in the slides
>
> Do not use any subtitles
> Do not use Paphos tytles, only scientific and simple sentences.
> Do not use examples in the formula slides
> Always in the slides with formulas give break down of the terms, what they mean

("Paphos" = pathos: dramatic, slogan-like titles.) Repeated on 2026-10-30: "keep the examples
separate from formulas and explain all the terms, no subtitles".

## Lecture 7.5 (robotics) deck (2026-10-30)

- **Length.** "I would like to make it much shorter interms of time, like half at least";
  "agian, not very long". Cuts come from removing whole topics, not from compressing each one.
- **Stay on the course subject.** "is it about the trainigna and not data for example?" — a
  lecture that drifted into generic training systems was replaced outright.
- **A loop is drawn as a loop.** "can you please show me as a loop instead of liner one?"
- **Architecture schema per model family.** "this full slide and the corresponding part inside
  the text is quite bulshit. instead I want a big visuall schema to shot what exactly we recive
  and what exactly we output … if the VLA outputs motor commands, then we should show that. if
  the VLA output tokens are something else that are later deterministically decoded into motor
  commands we should show that as well … for each of this categories a separate slide with a
  visual, with images or icons diagrams of how they work".
- **Paper-figure style.** He attached an architecture figure: "this is the style of shema and
  icons I was talking about not the bulshit you did" → illustrated inputs, coloured modules,
  internal model blocks, decoding stages, feedback paths.
- **Check overflow and arrows.** "pleas eruna. visual test to see that some objects go out of
  bound"; "can we please also fix the arrows?"

## Lecture 8 (evaluation) deck (2026-11-06/07)

- **Unclear example → concrete, familiar one.** "I dont get this, what is this. lets give a
  better example … a math benchmark … a prompt solve this problem, then a prompt solve this
  problem like a math proffessor, then a third coloumn instead of solve this we will have
  output 67".
- **Example slide after each formula slide.** "can you please show a visual example on the next
  slide how this is calculated" (×3).
- **The example must build intuition.** "very bad example like show that visually perplexity 2
  is like choosing from 2 words, the 10 is from 10".
- **One task through every step.** "take a single task and give the example for each of this
  steps"; "here also, lets give concrete examples of different tasks".
- **Simple ideas stay simple.** "for pass@k and majority@k we have kinda formulas etc. … it
  would be better to actually jsut give the example itself before that just with a text
  explaining what is the difference. This is super simple term that for some reason we are
  making super hard".
- **Carry one example across consecutive slides.** "give me example after this slide";
  "continue the previous example here"; "continue the previous example".
- **Use recognisable benchmark numbers.** "give here example of if model A is 80% on MATH-500
  and model B is 82% how accurate this 2% is".
- **Obvious process advice is not content.** "in general this part 5 is kinda obvious stuff.
  that we need to fix things and test different things. but I would like to go more technical
  into what we should be testing like example for each of the cases and maybe why". Later the
  part was dropped from the deck.

## Lecture 9 (CPT, SFT, LoRA) deck (2026-11-13)

- **Three-column output examples.** "instead of this, give 3 column example of how the output
  can look like. like wrong answer, differnt format etc".
- **Scope tree.** Top node "how to make the model better"; left branch prompting techniques
  (retrieval, chain of thought, few-shot, self-checking); right branch training techniques
  (CPT, SFT, LoRA) — the right branch is what the lecture covers.
- **Parts named after the techniques.** "part 1 Introduction", "part 2 continious
  pre-training", SFT, "part 4 lora".
- **Per-technique arc.** "we wanna start with what is CPT and then when we wanna use it" → a
  real example ("code llama is llama 2 + 500b code") → how training works → the risk
  (catastrophic forgetting) → fixing the evaluation before training → mitigations. For SFT:
  "keep the same structure of what is it, why it is used, and, like, how the training works".
- **No generic workflow slide.** "we basically don't need this slide because it shares the
  actual basics that is happening everywhere" (starting checkpoint, domain table…).
- **Questions to the agent are answered in chat.** "research and answer me inside the chat, not
  inside the slides. This is very important".
- **Text-point slides become diagrams.** "remove the gray subtitles that are hard to read and
  you have a lot of slides, especially in the CPT that has like 4 textual points, we dont need
  this to be like that. lets add visual showing."
- **Real provider formats.** "lets give exmplaes here for different providers, like llama has
  some token ways other have other".
- **Redundant slides merge.** "lets replace all the slides about this tool calling, because
  they are redundant to one slide, that will simply show that we mask the tool call results".
- **Experiment-design slides go.** Factorial CPT×SFT experiment: "what the … is this? lets
  remove this slide"; truncation: "seems that this is useless slide".

## Appendix: titles of slides he removed

Read as a pattern. Most are maxims built on "is not", "does not", "must", "needs" or "not only";
the rest are derivations, policies, audits, labs and quizzes.

- Lecture 3: "Check the reasoning—not the vocabulary".
- Lecture 4: "A useful speech f…", "Skipping and fast…", "WER measures disa…", "Read the
  acceptan…", "A page becomes te…", "Every block survi…", "Agreement…", "Restore th…", "Lab:
  explai…", the outline slide.
- Lecture 5: "Readable documents can still cross the wrong boundary", "First attempt: compare
  every…" (as first built), "SHA-256 is a deterministic fingerprint of bytes", "A digest key and
  a hash-table slot have different roles", "Digest distance does not measure text similarity",
  "Canonicalization changes the equality relation", "Why a matching minimum estimates overlap",
  "Why shingle width controls sensitivity to edits", "Short documents need a separate policy",
  "Whole-document deduplication can miss repeated spans", "How many coordinates are enough?",
  "Include band ID in the key · emit each pair once", "Inspect the largest buckets, not only the
  average", "Candidate retrieval and duplicate decision must be evaluated…", "Choosing a
  representative is a modeling decision", "Span-level methods", "Rolling hashes", "Winnowing",
  "Removing spans can damage structure", "Record identity must survive deduplication",
  "Candidate generation pipeline", "Contamination is not 'similarity with a benchmark'", "Apply
  a declared decision policy", "Audit the decontamination boundary", "Decontamination cannot
  prove independence", "Development leakage versus final-test leakage", "Offset coordinates are
  part of the detector contract", "False positives are not harmless", "Safe span replacement",
  "Resolve overlap before replacing text", "Deduplication is not a privacy guarantee", "What to
  remember: Fewer records is not the success criterion", "Regression tests for corpus
  integrity (Lab)", "Incremental additions and deletions have different costs", "A minimal
  integrity data model", "Family counts matter", "Measure how the corpus changed", "What does
  zero observed failure establish?", "Stratified audits need population weights", "Audit
  removals, not only retained data", "One record through Lecture 5", "Examples of ordering
  interactions".
- Lecture 6: "Running example: from the curated corpus to tensors", "'Token' names several
  different objects", "A tokenizer is not just a vocabulary file", "A round trip can change
  the…", "A research frontier: adaptive byte patches", "WordPiece: greedy longest-match
  encoding", "Best unigram segmentation by dynamic programming", "Encoding new text requires the
  learned merge order", "An overlap cannot b…", "Update only neighboring edges", "Lazy heap
  updates", "Write the loss with its mask and denominator", "Why pack at all? Two utilizations,
  not one", "The tokenizer-training corpus matters", "A concrete multilingual audit table", "A
  measured released-tokenizer fixture audit", "Continuing a checkpoint is not training a new
  tokenizer", "EOS does not isolate documents", "Block-diagonal causal attention for independent
  documents", "Overlapping windows preserve more context but can repeat…", "A simple next-fit
  packer", "Packing can change source exposure if remainders are dropped", all of "Part 5 —
  Counts and tests".
- Lecture 7: the "Ninety pe…" quiz, "Token-dynamic sampling: track consumed targets" (first
  version), "Ten draws can leave half…", the loss comparison, all of Part 4.
- Lecture 7.5: "Adaptation must improve closed-loop behavior".
- Lecture 8: "Example: tokenizer rankings ca…", "Evaluate the selector…", "Pass at k and
  majority…" (formula version), several early worked-example slides later redrawn, all of
  Part 5.
- Lecture 9: "Can gold ev…" (quiz), "Does a loss mask hide the…" (quiz), "Truncation can ch…",
  the three factorial-experiment slides, the generic CPT workflow slide, the extra tool-calling
  slides.

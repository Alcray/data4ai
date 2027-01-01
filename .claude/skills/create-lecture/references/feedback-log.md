# Lecture feedback log

Distilled from the author's Codex chat history for this course (Aug–Nov 2026). Each entry is
something the author asked for, rejected, or corrected, with a short quote so the reason is
not lost. `SKILL.md` states the rules; this file is the evidence behind them. Read it when a
rule in `SKILL.md` is unclear or when two rules seem to conflict.

Quotes are verbatim, typos included, so they can be searched in the original transcripts; "…"
marks omitted words. The transcripts are the Codex session logs under `~/.codex/sessions/` and
`~/.codex/archived_sessions/` whose working directory is this repository (the threads named
"Main lectures" and "Presentaitons" hold most of it).

## Thread: "Recreate Stanford CS324 page" (2026-08-15/16) — Introduction lecture

- **Local only.** The agent published the site unasked. "neer deploy a … web pag euntill asked.
  use only local".
- **Citation placement.** "whenereve you give the link in the text for the paper … lets have the
  (sutskeer et al. 2014) right aft3er that, instead of being in the end of the sentece".
- **Link the primary source of every named thing.** "Lest give the link to the original paper
  where BLEU was originally intorduced". "under the paragraph, lets add the twitter of
  sutskerever with asterisk" (asterisked author-handle footnote under the paragraph).
- **No duplicate table next to a chart.** "no need in this table".
- **Chart explanation belongs in the chart footer**, not a separate paragraph: "lets put this
  description as the small footer of the chart, instead of a separate paragraph".
- **Delete the "so the Transformer improved by 2.7 BLEU…" recap paragraph** after a chart that
  already shows it: "remove this".
- **No internal-note sentences.** "remove the sentence 'this is more precise then saying' bla
  bla, this is more like an internal note".
- **Over-designed example rejected.** The agent replaced a monospace example with card
  layouts. "this is extremly, extremly bad. Like you are making a tons of complications. make it
  minimalistic. LIke the original sentences looked great. you just had to highlight the …
  word instead of creating this akward stuff". Fix: plain monospace lines, one highlighted token.
- **Card grids read as AI slop.** "this blocks are looking a lot like AI slop generated."
  Preferred: mimic the real figure from the paper (the Transformer diagram) and grey out the
  inactive part; encoder and decoder get different colours.
- **Arrows.** "this arrows look ugly. can you draw normal arrows not 2 component once? if no,
  then lets do without any arrows".
- **Chart colour.** "I dont like the color scheme here of the progress bars. lets have them in
  the same color, most probalby gray and just use colors for highlights".
- **Keep a worked example parallel.** Position t+1 must use "the same example as in the
  position t", same five-line layout; when asked to add columns, "dont change the positions,
  only add the columnts".
- **Never expose the author's slip.** The author called BART encoder-only; the agent wrote
  "BART … are not encoder-only models". Wanted: "you should have written directly that it's
  encoder decoder and maybe tell me in the chat, no in the actual course material that I have
  slipped there." (This produced `AGENTS.md` and `content/COURSE_STYLE.md`.)
- **Lists.** Remove the trailing "and" from the second-to-last list item ("lets remove the
  word and here"; repeated in Lecture 1: "lets remove the 'and'").

## Thread: "Draft LLM evolution lecture" (2026-08-16) — first Lecture 1

- **Learning objectives are positive.** On "read a benchmark result as a measurement with a
  protocol, not as a property of a…": "lets change this sentece, lets use the system of do
  osmething, not not to do". No "X, not Y" framing.
- **Show, do not hedge.** "lets not use that wording here ['NLP was solved' … 'never literally
  true']. just describe that it tuned out that … instruction tuned models are used to do all
  this tasks. and we can show a small example of how the non instuct base models work. like the
  capital of france is ... and what is the capital of france for instuct".
- **Generate the example instead of describing it.** For the RLHF ranking table: "instead of
  writing description on how this were, for each of this categories and desscriptions I want
  you to generate the asnwer that is following that description. it's a better way to teach."
- **No disclaimers about illustrative data.** "Lets not mention that this are not real examples
  from training data. we can just say this examples show that it's eazier to compare fo rhumans
  of one is better then the other one".
- **Real published example beats a made-up one.** "lets maybe have the correct example of
  position bias, not this made up one. especially if we have a paper." (Result: the 80-question
  Vicuna/ChatGPT order-swap experiment from Wang et al.)
- **Real artifacts.** Wanted Sam Altman's actual launch post as a screenshot ("from my actual
  browser in chrome twitter"), with "his twitter with asterisk same as in intro"; a Guardian
  screenshot for GPT-2 with "the link to the oiginal post"; "lets use the original annoncement
  names and give the links"; "lets have the titles as hyperlincs to the articles".
- **Handle a myth by stating the fact.** "even though its often thought that sam altman said
  this exact words, he never actually made this quote publically. and then explain the stuff".
- **Delete defensive clarifications.** "The #### delimiter—not \boxed{}—is part of GSM8K's
  original answer format." → "lets remove this sentence".
- **Citation rule, again, everywhere.** "all the paper reference hsould be after the
  hyperlink/name. so basically put it there and update the style file to mention this
  explicetly".
- **Consistent output styling.** "if on the left one you use something like a code block, then
  on the right one you should also use the code block as showing llm output".
- **Compare like with like.** "pass@k, exact final answer, accuracy they are like compareing
  yellow with hot … lets explain under it with an example what pass@k and majority@k is".
- **No long horizontally scrolling tables.** "this is an extemly long scroll talbe, lets redo".
- **A timeline should be a graph with real logos.** "I want this to actually look like a
  grpah, not a table … and use the esact small logos instead of just letters". Later: one lane
  per provider on the y-axis, dates on the x-axis, to show release cadence.
- **Exact dates.** "lets have one exact month here. would love to see exact mothes."
- **Official data, not invented charts.** "do not come up with charts, take official once of
  stock markets". No overlapping labels ("first of all, here is overlapping").
- **Tell the real story.** The author remembered the Llama 4 episode as benchmark rigging; the
  lecture states what is documented (private Arena variant vs the downloadable checkpoint).
  Facts get verified, then stated plainly; corrections go to chat.
- Short titles for moments: "lets call this just DeepSeek moment and in the explonation add the
  R1".

## Threads Aug 21–31 — Lecture 1 polish, curriculum

- **Quality bar.** "we need like stanford level course. the course that stanford will invite me to
  lecture. that's the quality we are looking for".
- **New lectures copy Introduction + Lecture 1.** "follow the exact same style, the very important
  exact same style, in terms of the wording and the visuals … the minimum style of the course".
- **Release timeline.** Interactive hover with a short fact and a source link per model; start at
  ChatGPT; no horizontal scroll ("I dont really want the scroling"); labels must not overlap or be
  cut off; real GA dates ("do not use the 16 august and actually show the gpt 5.6 release date,
  not today").
- **Delete meta-explanations and hedged lead-ins.** On "Why not price ÷ market
  capitalization? …": "remove this part". On "Three episodes explain the shape without
  pretending that they are the only cause": "lets remove this part. keep only the facts withot
  this title".
- **No scrolling blocks.** "redo thsi part to do without scroling".
- **Real-life example per concept.** "for each of this lets get real life example … for VLM lets
  try to put image in and as output like draw the bounding boxes … the multimodal lets include
  the video and show the summarty of the video, the video should be playing. for vla lets show a
  robo hand working" (the author's own hackathon video).
- **Unexplained widgets go.** Interactive checkpoint: "not sure what and why this is, lets remove
  thsi". Old static stock charts: "not sure what this bulshit is, maybe we should just remove".
- **Keep the summary in sync.** "dont forget to update what to remember".

## Thread: "Main lectures" (2026-09-01 →) — Lecture 2

- **Meta sentences removed.** "Terms such as real, labeled, unlabeled, and synthetic describe
  different propert…" → "lets remove this phrase". "The useful question is therefore not 'What
  can AI do?' in the abstract. Ask: whi…" → "lets remove this text".
- **No pointers to other lectures.** "Lecture 3 turns this source record into a provenance
  graph; Lectures 4 and 5 exa…" → "remove this part". Later, for Lecture 3: "we dont need the
  clear bounderies pointing students to somewhere".
- **Tables never scroll sideways** (asked four times in one review): "make this table not
  scrollable, but so that all the info is displayed".
- **Define the types first, then show how each is used.** "before getting to this unlabled
  part, lets start with explonation of differnet types of data … give example of how each type
  of the data can be used. like unlabled for pre-training and how the loss … look like … some
  labled datra that can be used as sft … a math problem as an input and lable as the solution".
- **A process is a timeline, not a table.** "lets create like a timeline on how this things will
  work not a talbe but I like the content of the table". Then: "make it first horizontal and not
  vertical, and second try to do less vibe coded rather then square boxes with round edges for
  each of the steps an dmaybe the text explonation of the steps hsould be outside of this graph
  like under neath". Side processes (distillation, test-time compute) are branches; the
  unknown future stage (recursive self-improvement) is drawn transparent.
- **Matrix layout.** "lets have the origin not as tiles but as raw names and the supervision as
  column names. then lets have the use first and after that an example".
- **Plain connective prose.** "The two questions above are a first cut. A complete record
  should also identify" → "something like additionally besides the origin and supervision we
  need to thinkg about", in the same style as the earlier items, "without the table thing".
- **Data examples look like real data.** "change the presentation style to like literally a
  codeblock style … and very importatnly the x=5 shoud be in the \boxed{} as in real data
  examples".
- **Explain every symbol.** "for this and in general for all of this formulas I want you to also
  give explonation on what each of the element ehre mean".
- **Honest, plain headings.** "I guess the title is incorrect for this table … maybe we can
  simply call this examples".
- **Real specimens.** "build blocks here each contining a small prt of real data do see how the
  warc different from wat different from wet".
- **Published pipelines, referenced.** "show me visually this two exapmles … the same pipeline
  as in openmathinstruct 2 and reference it".
- **Weak visual called out.** "you were able to build visually amazing stuff. this is not good.
  please do, maybe even with some animations".
- **Try-it-yourself blocks, frontend only.** "lets have a problem from this benchamrk and exact
  same prompt as as given to model and ask for the anwer then show the right answer … fully
  front, no backend". Also a "minimal version of lablestudio … fully in frontend".
- **Real claims, tweets, fun facts with sources.** "same as in lecture 1 twitts or claims from
  dario amoday that claude models are used by china to distill … add the fun fact of when the
  claude code source code was licked".
- **No studio / contract / checkpoint sections.** Data–capability contract studio: "lets remove
  this part". Lecture 1 "Studio: reconstruct a model lineage": "remove that mentioning".
  Lecture 3 final interactive checkpoint: "rmeove".
- **No course-wide Armenian model.** "there is no specialized armenian model, it can be a
  project, but it's not". Armenian appears only as a concrete case study.

## Lecture 3 (2026-09-15/18)

- **Depth after foundations.** "since this are not fundamentals any more, we need to get deep
  into the topic, but please, also read what other lectures are about, not to mix up this
  courspus creation with other stuff".
- **Define every term where it first appears, with an example.** "explain what strata is and
  give an example"; "explain what is oversampling"; "explain what is prevalence"; "explain what
  is frontier, what is seed domain, sitemap feed etc"; "explain please what is crawler access
  policy"; "explain what yield is, if it is a statistical word"; "explain what does this
  intuitevly mean".
- **Examples after tables and rules.** "would love to additionally see after the table some
  examples/intuiiton what the stop rules could be and how they are defined"; "give a concrete
  example of how and why this could happen".
- **Answer in the lecture voice, never as Q&A.** "please write this explonation here as well,
  but not as an answer to my question, but rather just the natural explonation"; "do not
  explain to me, put the answer directly here as an example of explonation of the lecture
  naturally".
- **Example numbers must mean something.** "seems that the source A and souce B are
  independent. so what exactly does the 0.5 show? I guess nothing?"; "80% seems a little too
  low".
- **Go deep where the idea is central.** Distillation: "for this lets go really deep. how the
  math workds … why we is it faster to bring the student to teacher probability distribution …
  go deep technical with formulas".
- **Visuals for distributions and state machines.** "can you show an abstract visual example of
  this distribuitions and how they can overlap"; "can you make this visual?" (a text arrow
  chain became a state diagram).

## Lecture 4 (2026-10-02/03)

- **Structure.** "can you please break down the lecture 4 into 4-5 large subtitles? I really
  love the material, but like its a bit unstructured". (Five named parts with short
  transitions; the deck got the same parts.)
- **The author's own work as the example.** The Toloka crowdsourcing pipeline from his
  Interspeech paper: banning workers who skipped too fast, quality checks via ASR WER, the
  parentheses case ("there were no explicit instructuions to our annotators, that they need to
  read out what is inside the brackets. so some of them just skiped it"). "would love to show
  the students this".
- **One example per type, and it must also be on the slides.** "I want you to give me example
  from each of this types and most importantly this examples should be in the slides".
- **Disclaimers shrink to an asterisk.** "These numbers are constructed for teaching. They are
  not proposed mixture weight…" → "lets add this as an asterix, this are example numbers, do not
  infere a good data distribution".
- **A principle the author cannot picture needs a concrete case.** On "Standardize the output
  contract, not necessarily the extraction algorithm.": "please give some example that this
  work, I cannot think of this".
- **Good example → add the visual and the good outcome.** "good example, lets have visual
  exapmle with this as well. like a real forum photo"; "this is a really good example. lets show
  what a good extraction of this will look like"; "give an example of a good and bad one";
  "give visual explonation on what this is".
- **No defensive framing of code.** "This is deliberately not a production extractor. It gives
  us an interpretable ba…" → "lets rmeove this part … and lets give exmaple on when this will
  fail, like I want to discuss with students this code during my presentation".
- **Concrete how-to.** "giove here a more conrete example of how to actually extract text from
  pdf in a good way".

## Lecture 5 (2026-10-03)

- "lets make the lecture 5 super technical, lke keep what we already have, and lets add a lot of
  explonation of this added technical part".

## Lectures 6–9 text (2026-10-13 → 11-13)

- **Frontier = newest released models, verified.** "is my tokenization lecture here a frontire?
  … what the new china models actually used"; "why not qwen next, qwen 3.8, glm 5.3 kimi k3?
  this are much newer". Model outputs shown in a lecture are real ("is this the real tokenizer
  outputs of this models? if no, lets use real").
- **Missing basics get concrete algorithms and examples.** "for some reason we have completly
  skiped normalization. lets actually give example of algorithms of normalization, explain how
  they work. for example NFC … lower register … also an exmple of armenian եվ to և, or 7 to
  seven".
- **Trim repetition across lectures.** "take a step back on the previous lectures, and remove
  the redundant information and add some more techinical parts" (Lecture 7 lost repeated recaps
  and checklists, ~45% shorter, gained worked derivations).
- **Stay on the course subject and keep it short.** Lecture 8 (optimizers, distributed
  training): "is it about the trainigna and not data for example?" → "make it much shorter …
  like half at least" → replaced by a short robotics lecture ("agian, not very long").
- **Text and slides stay in sync.** Every deck change in Lectures 4–9 was mirrored in the
  chapter (examples added to a slide were added to the text; renamed approaches were renamed in
  both).
- **Bad text and its slide go together.** "this full slide and the corresponding part inside
  the text is quite bulshit. instead I want a big visuall schema to shot what exactly we recive
  and what exactly we output".
- **Obvious advice is not content.** "this part 5 is kinda obvious stuff. that we need to fix
  things and test different things. but I would like to go more technical into what we should
  be testing like example for each of the cases and maybe why".
- **Technique sections follow: what it is → when it is used → a real example → how training
  works → the risk → how it is mitigated.** (CPT with Code Llama; SFT with OpenMathInstruct-2.)

## Other threads

- **Course overview PDF (2026-09-04).** Em-dash asides removed by name: "no need for this phrase
  —after a preparatory introduction to Transformers and this phrase —not as standalone scores."
  "keep the minimal style please, yet informative"; "redesign … so that it is not so cluttered".
  On a message he drafted himself: "I like this version, so that it's clear from the first
  sentence what's going on".
- **Lecture 1 release chart (2026-09-02/05).** Official logos, exact official model names
  ("make sure that you have the correct model names"), no clutter, one consistent rule for which
  names are shown ("there is no consistency which model names are shown which are not"), only
  major releases labelled, same-family same-day releases as one marker, native SVG circles.
- **What he wrote on 2026-11-13 when asking for this skill.** "I've set a lot of times that
  please remove this random example, please remove this random numbers, please like do not
  explain something as you're explaining to people, just explain like they're the facts."

# Deck mechanics

How lecture presentations are built in this repository. Verify against the code before relying
on a detail; the renderer changes as decks are refined.

## Where things live

| What | Where |
|---|---|
| Chapter source (source of truth) | `content/lectures/lecture-N.qmd` |
| Generated chapter HTML (never edit) | `app/generated/lecture-N.ts` |
| Presentation shell, slide chrome, overview, notes, navigation | `app/Lecture1Presentation.tsx`, `app/Lecture1Presentation.css` |
| Hand-built decks | `app/Lecture1Presentation.tsx`, `app/Lecture2Presentation.tsx` (+ `Lecture2DataLabs.tsx`), `app/Lecture3Presentation.tsx`, each with its `.css` |
| Data-driven decks (files 4–16) | `app/future-decks/lecture-N.ts`, typed by `app/future-decks/types.ts` |
| Renderer for data-driven decks | `app/FutureLecturePresentation.tsx`, `app/FutureLecturePresentation.css` |
| Launch button, routing, resume position | `app/page.tsx`, `app/lecture-navigation.ts` |
| Slide and chapter figures | `public/lecture-N/*.svg|png|jpg|mp4` |
| Figure generators | `scripts/render-*.py`, `scripts/render-*.mjs`; data in `content/fixtures/` |
| Web screenshots | `scripts/capture-web-element.mjs` |
| Tests | `tests/future-lectures.test.mjs`, `tests/presentation-chrome.test.mjs`, `tests/lecture-navigation.test.mjs`, `tests/lecture7-content.test.mjs`, `tests/lectures8-9-content.test.mjs` |
| Old PowerPoint pipeline (only on explicit request) | `presentations/`, `.agents/skills/lecture-deck-style` |

## File numbers and lecture numbers

From file 8 on, the file number is one ahead of the lecture number:

| File | Shown as |
|---|---|
| `lecture-1` … `lecture-7` | Lecture 1 … 7 |
| `lecture-8` | Lecture 7.5 (Robotics) |
| `lecture-9` | Lecture 8 |
| `lecture-10` … `lecture-16` | Lecture 9 … 15 |

`deck.number` is the file number. `FutureLecturePresentation.tsx` converts it for display and
decides the draft label (`isDraft = deck.number > 9` at the time of writing: Lecture 9 onward).
Figure scripts are sometimes named by the displayed number (`render-lecture9-*.py` writes to
`public/lecture-10/`), so check the output path.

## A data-driven deck

```ts
import type { LectureDeck } from "./types";

const source = { label: "Lecture 9 · Continued pretraining and SFT" };

const deck: LectureDeck = {
  number: 10,                       // file number
  title: "Continued pretraining, SFT, and instruction data",
  slides: [
    { title: "Part 1 — Introduction", section: "Part 1 — Introduction", kind: "divider", notes: "…", source },
    {
      title: "Methods for adapting a language model",
      section: "Training and inference-time methods",
      textAnchor: "adaptation-methods",          // id of the passage in the chapter
      kind: "image",
      image: { src: "lecture-10/adaptation-methods.svg", alt: "…full description…" },
      notes: "Two to four spoken sentences.",
      source,
    },
    // …
  ],
};
export default deck;
```

A new deck file must be imported and added to the `decks` map in
`app/FutureLecturePresentation.tsx`.

### Slide kinds (`SlideSpec.kind`)

| Kind | Renders | Use for |
|---|---|---|
| `divider` | Full-screen part title | "Part N — Name" between parts |
| `image` | One figure, optionally with a few points beside it | Diagrams, worked visual examples, screenshots. Omit `items` for a full-width figure |
| `specimen` | Up to three labelled monospace blocks | Records, prompts, model outputs side by side |
| `table` / `comparison` | A table from `headers` + `rows` | Real numbers, before/after, options |
| `formula` | Formula, with legend when `formulaLayout: "legend"` | See below |
| `code` | A code block, optional points | Code the class will discuss |
| `flow` | Numbered steps in a row | A short real pipeline (three to five steps) |
| `bars` | Horizontal bars with values | A small numeric comparison |
| `reading` | Large text only | A prompt read aloud in class |
| `points` | Numbered text fragments | Avoid; the author asks for these to become visuals |
| `question` | Prompt with a reveal button | Avoid; the author removes quiz slides |

Every slide needs `title`, `section`, `kind`, and `notes`. `source` becomes the footer; give it
a `url` when the slide shows published numbers or a screenshot.

### Formula slide

```ts
{
  title: "Replay is an exposure choice",
  section: "Replay is a controlled exposure decision",
  kind: "formula",
  formula: "Lmix = α Ltarget + (1 − α) Lreplay",   // text fallback
  formulaAnchor: "replay-objective",               // id of the display equation in the chapter
  formulaLayout: "legend",
  headers: ["Term", "Meaning"],
  rows: [["Lmix", "Combined training loss"], ["α", "Domain share of scored tokens"], /* every symbol */],
  formulaExplanation: "One plain sentence saying what the formula computes.",
  notes: "…",
  source,
}
```

`formulaAnchor` pulls the native MathML from the rendered chapter, so the chapter equation
needs an id and the lecture's generated HTML must be listed in `formulaChapters` in the
renderer. `termMath` supplies MathML for legend labels that need subscripts. The worked example
is the next slide (`image`, `bars`, `table` or `specimen`), never `items` on the formula slide.

### Parts

Recent decks (files 5–10) mark parts with `kind: "divider"` slides titled "Part N — Name".
File 4 uses the older `deck.parts` array, which also renders a topics line under the part
title; do not add a topics line to new decks. Match the chapter's `## Part N — Name {#anchor}`
headings one to one.

### Slide-to-text links

`textAnchor` on a slide is the `id` of the chapter passage it comes from; add the id in the
QMD (`{#anchor}` on a heading, figure or div). "Go to text", passage highlighting and return to
the same slide are wired for file 4 (`openText` and `rememberPosition` in the renderer, helpers
in `app/lecture-navigation.ts`); extend those conditions when another lecture needs them. A
test checks that every Lecture 4 anchor exists and is unique.

## Hand-built decks (Lectures 1–3)

Slides are JSX inside the lecture's TSX file, wrapped in a frame that takes `kicker`, `title`,
`notes` and optional `source`. Their visuals reuse the chapter's own data (the release
timeline, the market chart, the preference examples, the labelling lab) through shared
components. Edit these in place; do not port them to the data-driven format unless asked.

Canvas: 1280 × 720, white background, base text 20px. Chrome classes: `lp-kicker` (uppercase,
accent, small), `h2` title, `lp-slide-body`, `lp-source` footer. Tokens: accent `#7253ED`,
accent dark `#5B3FD4`, tint `#F2EFFE`, ink `#111827`, muted `#6B7280`, border `#E5E7EB`, code
background `#F6F7F9`.

## Figures

- Generate SVG with a script so the figure can be rebuilt and tested; keep the palette above.
- Draw at the slide's aspect (the recent scripts use a 1400 × 560 viewBox for a full-width
  figure) with text large enough to read from the back of a room.
- One figure serves both the chapter and the slide. Reference it as `lecture-N/name.svg` in the
  deck and with the same path in the QMD.
- When a regenerated SVG is cached in his browser, add or bump a `?v=<hash>` suffix on `src`
  (file 8 does this).
- Screenshots of real pages go under `public/lecture-N/` (file 2 uses `evidence/`), with the
  source URL in the slide's `source` and in the chapter caption.
- Give every image an `alt` that states what the figure shows, including its numbers.

## Commands

```bash
npm run content:render      # after any QMD change (needs Quarto: npm run setup:quarto)
npm run build
node --test tests/future-lectures.test.mjs tests/presentation-chrome.test.mjs
npm run dev                 # http://localhost:5173/data4ai/?lecture=N&mode=presentation
```

The project needs Node 22 or newer; the default shell may select Node 20
(`~/.nvm/versions/node/v22.*/bin` has the right one, as used by
`scripts/run-local-preview.sh`). `npm test` runs a legacy starter test that references files
this project no longer has; use the `node --test` line above.

The author usually reviews on a long-running local preview started by
`scripts/start-local-preview.sh`. Check slides there after a change, at more than one window
size. Presentation keys: arrows to move, `O` overview, `S` speaker view, `F` full screen, `Q`
exit.

## Publishing

Nothing is committed, pushed or deployed unless he asks. Publishing a lecture means removing
its draft label in the QMD title, `app/page.tsx`, `content/lectures/curriculum.qmd` and the
deck's draft logic, then deploying only that lecture to production; he states this each time
("deploy to production without the draft tag").

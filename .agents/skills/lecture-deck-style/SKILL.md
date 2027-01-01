---
name: lecture-deck-style
description: >
  Build a PowerPoint (.pptx) export of a Data for AI lecture with pptxgenjs.
  Use ONLY when the user explicitly asks for a PowerPoint or .pptx file. A
  request for a "presentation", "deck" or "slides" for a lecture means the
  in-browser deck and is handled by the create-presentation skill, not this one.
---

# Lecture deck style (Data for AI) — PowerPoint export only

> The course's presentations are the in-browser decks. For content and style rules
> (titles, subtitles, formulas, examples, what gets a slide) follow
> `create-presentation`; this file covers only the PPTX build pipeline.

The decks are **visual support during class**, not handouts. The prose lives in
`content/lectures/<lecture>.qmd` (source of truth — read the relevant lecture
before building) and in the deck's speaker notes. Slides carry short phrases,
numbers, and diagrams. Existing canonical builds: `presentations/build.js`
(lecture 1) and `presentations/build2.js` (lecture 2). Reuse their helpers and
patterns instead of inventing new ones.

## Non-negotiables

1. White background. One accent: the course violet `#7253ED` from
   `app/globals.css`. No decorative bars, stripes, title underlines, or emoji.
2. Text budget per slide: a kicker, a title, and phrases — never paragraphs.
   Sentences from the lecture become 3–8 word fragments; the full prose goes
   into `addNotes(...)` speaker notes (2–4 sentences).
3. Visuals come from the lecture itself: its images (`public/lecture-N/`),
   its logos, and native recreations of its figures (flows, matrices, charts,
   formulas). If a wanted visual is not in the lecture, ask the user first.
4. Cite numbers: a 12pt faint source line on every slide that shows figures.
5. Never overflow. If text is tight, cut text, then enlarge the box, then
   shrink the font — in that order.

## Design system (copy these constants verbatim)

```js
const INK = "111827", MUTED = "6B7280", FAINT = "9CA3AF";
const ACCENT = "7253ED", ACCENT_DK = "5B3FD4", TINT = "F2EFFE";
const HAIR = "E5E7EB", CODE_BG = "F6F7F9", SLATE = "334155", TEAL = "087F6D";
const F = "Segoe UI", MONO = "Consolas";   // Office-standard faces
const W = 13.33, H = 7.5, M = 0.5;         // LAYOUT_WIDE, always set explicitly
```

Chart series colors come from the lecture's own figures where they exist
(e.g. the market chart's ticker colors); otherwise ACCENT for the primary
series and SLATE for the comparison series. TEAL is reserved for the lecture's
own annotations (e.g. VLM person boxes).

## Slide chrome

Every content slide: kicker (`12pt bold ACCENT, charSpacing 3`, e.g.
`LECTURE 2 · LABELS`) at y 0.38; title `30pt bold INK, valign top` at y 0.68
(keep ≤ 50 chars so it never wraps into the kicker); page number bottom-right
`12pt FAINT`. Title slides drop the chrome for a 50–54pt two-color title
(second phrase in ACCENT). Sources: `12pt FAINT` bottom-left.

## Layout patterns (pick, don't invent)

- **Numbered-step flow**: rounded rects (1pt HAIR outline), violet number
  circles, arrows (`LINE` + `endArrowType: "triangle"`) in the gaps. Serpentine
  connectors route *around* boxes through gaps — never through box interiors.
- **Lane timeline**: provider lanes (logo + name left), violet dots by date,
  labels centered above the dot. In dense year views: dots for everything,
  exactly ONE flagship label per lane, clamped on-canvas. Hollow dot
  (white fill, ACCENT line) = restricted access. Stagger above/below only when
  lane height ≥ 0.5" and x-gaps are checked.
- **score = f(...) chips**: violet-tint `ROUNDED_RECTANGLE` chips for each
  dependency between mono `score = f (` and `)`.
- **Mono panels**: `CODE_BG` rounded rect + `MONO` 11.5–16pt for records,
  specimens, terminal examples. Header = bold tag + faint subtitle.
- **Stat rows**: 26–42pt bold ACCENT number, 12.5pt MUTED label below.
- **Tables**: header row bold with 1pt INK bottom border; body rows 0.75pt HAIR
  bottom border only; no vertical lines, no fills.
- **Callout panel**: TINT rounded rect, INK headline, ACCENT_DK bold key terms.
- **Formulas**: styled text runs with `subscript: true` — never LaTeX, never
  images.

## Build pipeline

1. Source of truth: read the lecture qmd. Write/extend a `presentations/buildN.js`
   (pptxgenjs, `LAYOUT_WIDE`). Set `fontFace` on every element. Add speaker
   notes to every slide.
2. Rasterize any new SVG logos with `node presentations/prep-assets.js`
   (sharp, 512px PNG into `presentations/assets/logos/`). Compose video
   poster covers (poster + dark play badge) there too.
3. Build, then post-process: `python3 presentations/fix-ppr.py <file>.pptx`
   — pptxgenjs emits one `<a:pPr>` per run when mixing inline styles, which
   PowerPoint re-layouts; the script keeps only the first per paragraph.
4. QA: `presentations/qa.py` (python-pptx bounds + tight-line check) then
   render with the portable LibreOffice in `presentations/.tools/lo` and
   `pypdfium2` at scale 2.0. Treat flagged TIGHT-LINEs with mixed run sizes as
   suspects, verify visually.
5. Visual gate: dispatch the `document-skills:judge` subagent on ALL pages with
   the design brief, per-slide intent, and the font-substitution caveat
   (LibreOffice substitutes Segoe UI/Consolas — do not let it flag that).
   Repair failures, re-render, re-judge only failed pages.
6. Videos: local mp4 → `addMedia({ type: "video", cover: "data:image/png;base64,…" })`
   (poster + play badge). YouTube-only clips → `type: "online"` with the embed
   URL and a hairline frame; mention it needs internet.

## Pitfalls

- `#` in hex colors corrupts the file; 8-char hex too. Use `opacity`/`transparency`.
- `bullet` is a paragraph property: fresh options object per item
  (e.g. `const bu = () => ({ code: "2013", indent: 10 })`), with `breakLine: true`.
- Never reuse an options object across addShape/addText calls (pptxgenjs
  mutates in place) — use factory functions.
- Charts: clustered bars may use `dataLabelPosition: "outEnd"`; stacked may not.
- Keep 10–15% width slack in every text box — the render preview's substituted
  fonts are wider than Segoe UI.

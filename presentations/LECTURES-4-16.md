# Lectures 4–16: draft browser presentations

Lectures 4–16, including these presentations, are drafts. Lectures 1–3 are not marked as drafts.

These presentations use the same browser player and white/violet visual style as Lectures 1–3. The complete derivations, exercises, and references live in the corresponding `content/lectures/lecture-N.qmd` files; slides are teaching support, not substitutes for the chapters.

## Teaching from the course site

Open a lecture from the sidebar and select **Present lecture**. Direct links also work:

```text
/data4ai/?lecture=4
/data4ai/?lecture=4&mode=presentation
```

Replace `4` with any lecture number through `16`. Presentation links can include the slide hash written by the player. Exiting returns to the same chapter. These files must be deployed before the presentations are available on the hosted course site; a local build does not update that site.

- Left/right arrows: move through slides.
- **O** or **Overview**: choose a slide visually.
- **S**: open the speaker view with explanatory notes; allow the browser popup if asked.
- **F** or **Fullscreen**: enter full-screen presentation mode.
- **Q** or **Exit**: return to the chapter.
- On checkpoint slides, ask for a prediction before selecting **Reveal explanation**.

The chapters are reference material, not scripts to read aloud. Lectures 4–8 are especially long; their decks select a core teaching route rather than one slide for every subsection. Use the laboratory and remaining derivations for preparation or a separate practical session. Lectures 9–16 include explicit 90-minute routes in their chapters. Numerical teaching examples are labeled as constructed examples; published claims link to their primary sources.

## Sources and maintenance

| Material | Source |
|---|---|
| Student-facing chapters | `content/lectures/lecture-4.qmd` through `lecture-16.qmd` |
| Slide content and notes | `app/future-decks/lecture-4.ts` through `lecture-16.ts` |
| Shared layout | `app/FutureLecturePresentation.tsx` and `.css` |
| Existing player | `app/Lecture1Presentation.tsx` (reused, unchanged) |
| Bibliography | `content/references.bib` |

A slide's `section` must match a chapter heading exactly. Keep visible text short and place full explanations in `notes`. Use native text, formulas, tables, and flows; do not convert chapter paragraphs into screenshot slides.

After editing:

```bash
npm run content:render
node --test tests/future-lectures.test.mjs
npx tsc --noEmit
npm run build
```

Then inspect the browser presentations, including revealed answers and the overview. Structural tests check chapter/deck alignment, sources, notes, and content budgets; they do not replace checking legibility and clipping in the actual player. Generated TypeScript under `app/generated/` must only be updated by the rendering command.

The laboratory fixtures are intentionally small correctness checks, not evidence of full-scale model improvement. Follow the dependencies and experimental controls in each chapter before running larger experiments. No deployment is performed by these build commands.

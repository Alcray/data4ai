#!/usr/bin/env node
// Flag slides the author removes or rewrites in data-driven decks (app/future-decks/lecture-N.ts).
//
// Usage (from the repository root, file numbers):
//   node .claude/skills/create-presentation/scripts/lint_deck.mjs 10
//   node .claude/skills/create-presentation/scripts/lint_deck.mjs --summary 4 5 6 7 8 9 10 11 12 13 14 15 16
//
// The checks are heuristics drawn from his review history. A hit is a slide to look at.
// Hand-built decks (Lectures 1–3) are JSX and are not covered.

import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(join(process.cwd(), "package.json"));
const ts = require("typescript");

async function loadDeck(number) {
  const source = readFileSync(join(process.cwd(), `app/future-decks/lecture-${number}.ts`), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return (await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`)).default;
}

const displayNumber = (n) => (n === "9-1" ? "9.1" : n === "9-1" ? "9.1" : n === 8 ? "7.5" : n >= 9 ? String(n - 1) : String(n));

const maxim = /(?:\bis not\b|\bare not\b|\bdoes not\b|\bdo not\b|\bcannot\b|\bmust\b|\bneeds?\b|, not |—not |\bnot only\b|\bnot just\b)/i;
const twoSentences = /[.!?]\s+\S.*[.!?]?\s*$/;
const disclaimer = /\b(?:toy example|schematic|illustrative|not a reproduced|teaching records|constructed)\b/i;

function lint(deck) {
  const findings = [];
  const add = (index, slide, check, advice) =>
    findings.push({ index: index + 2, title: slide.title, kind: slide.kind, check, advice });

  if (deck.subtitle) findings.push({ index: 1, title: deck.title, kind: "title", check: "subtitle", advice: "title slide has no subtitle" });
  for (const part of deck.parts ?? []) {
    if (part.topics?.length) findings.push({ index: 0, title: part.title, kind: "part", check: "subtitle", advice: "part divider shows a topics line; dividers carry the part name only" });
  }

  deck.slides.forEach((slide, index) => {
    const previous = deck.slides[index - 1];
    const next = deck.slides[index + 1];
    const title = slide.title ?? "";

    if (slide.kind === "question") add(index, slide, "quiz", "question/reveal slides are removed; show the example instead");
    if (slide.kind === "points") add(index, slide, "text-points", "a slide of text fragments; replace with a diagram or example, or cut");
    if (/\b(?:lab|studio|exercise|what to remember|outline|running example|check your understanding)\b/i.test(title)) add(index, slide, "non-teaching", "lab, outline, wrap-up and running-example slides are removed");
    if (slide.kind !== "divider" && maxim.test(title)) add(index, slide, "maxim-title", slide.kind === "points" || (slide.items?.length ?? 0) > 0 ? "caution as a title with text points under it; these slides are removed" : "caution as a title; keep only if the figure, table or code on the slide shows the point");
    if (slide.kind !== "divider" && (twoSentences.test(title) || /[.!]$/.test(title))) add(index, slide, "dramatic-title", "title reads as a slogan; use a plain scientific phrase or sentence without a full stop");
    if (/\?$/.test(title)) add(index, slide, "question-title", "title is a question; state the topic");
    if (title.length > 70) add(index, slide, "long-title", "title is longer than 70 characters");
    if (slide.subtitle) add(index, slide, "subtitle", "no subtitles on slides");
    if (!slide.notes || slide.notes.trim().length < 40) add(index, slide, "notes", "every slide needs two to four sentences of speaker notes");

    if (slide.kind === "formula") {
      const legend = (slide.rows?.length ?? 0) > 0;
      if (!legend) add(index, slide, "formula-legend", "formula slide needs a Term / Meaning legend for every symbol");
      if (legend && !slide.formulaExplanation) add(index, slide, "formula-explanation", "add one plain sentence saying what the formula computes");
      if ((slide.items?.length ?? 0) > 0) add(index, slide, "formula-example", "no example or extra points on a formula slide; move them to the next slide");
      if (/\d\s*[=≈]\s*\d|\b\d+(?:\.\d+)?%/.test(slide.formula ?? "") && /^(?:a concrete|example|worked)/i.test(title) === false && /[=≈]\s*[\d.]+\s*$/m.test(slide.formula ?? "")) add(index, slide, "formula-example", "the formula text contains a numeric example; give the example its own slide");
      if (next && next.kind === "formula" && (!previous || previous.kind === "formula")) add(index, slide, "formula-run", "three formula slides in a row; put a worked example between them");
    }

    const itemCount = slide.items?.length ?? 0;
    if (slide.kind === "image" && itemCount > 3) add(index, slide, "image-text", "figure slide with more than three text points; let the figure carry it");
    for (const item of slide.items ?? []) {
      if (item.split(/\s+/).length > 14) { add(index, slide, "long-text", "a line of more than 14 words belongs in the notes"); break; }
    }
    for (const value of [...(slide.items ?? []), slide.image?.caption ?? ""]) {
      if (disclaimer.test(value)) { add(index, slide, "disclaimer", "disclaimers go in the notes, not on the slide"); break; }
    }
    if (slide.kind === "code" && (slide.code ?? "").split("\n").length > 16) add(index, slide, "long-code", "more than 16 lines of code; keep only code the class will discuss");
    if (slide.kind === "image" && slide.image && !slide.image.alt) add(index, slide, "alt", "image needs alt text describing the figure");
  });

  if (!deck.slides.some((slide) => slide.kind === "divider") && !(deck.parts?.length)) {
    findings.push({ index: 0, title: deck.title, kind: "deck", check: "parts", advice: "no part dividers; split the deck into three to five parts" });
  }
  return findings;
}

const args = process.argv.slice(2);
const summary = args.includes("--summary");
const numbers = args.filter((arg) => /^(?:\d+|9-1)$/.test(arg)).map(arg => arg === "9-1" ? arg : Number(arg));
if (!numbers.length) {
  console.log("usage: lint_deck.mjs [--summary] <file number> [...]");
  process.exit(2);
}

const checks = ["quiz", "text-points", "non-teaching", "maxim-title", "dramatic-title", "question-title", "subtitle", "formula-legend", "formula-explanation", "formula-example", "formula-run", "long-text", "disclaimer", "notes", "parts"];
if (summary) console.log("file  shown  slides  " + checks.map((c) => c.slice(0, 11).padStart(11)).join(" "));

for (const number of numbers) {
  const deck = await loadDeck(number);
  const findings = lint(deck);
  if (summary) {
    const counts = Object.fromEntries(checks.map((c) => [c, 0]));
    for (const finding of findings) if (finding.check in counts) counts[finding.check] += 1;
    console.log(`${String(number).padStart(4)}  ${displayNumber(number).padStart(5)}  ${String(deck.slides.length + 1).padStart(6)}  ` + checks.map((c) => String(counts[c]).padStart(11)).join(" "));
    continue;
  }
  console.log(`\nLecture ${displayNumber(number)} (file ${number}): ${deck.slides.length + 1} slides, ${findings.length} findings`);
  const kinds = {};
  for (const slide of deck.slides) kinds[slide.kind] = (kinds[slide.kind] ?? 0) + 1;
  console.log("kinds: " + Object.entries(kinds).map(([kind, count]) => `${kind} ${count}`).join(", "));
  for (const finding of findings) {
    const where = finding.index ? `slide ${finding.index}` : "deck";
    console.log(`  [${finding.check}] ${where} · ${finding.title}\n      ${finding.advice}`);
  }
}

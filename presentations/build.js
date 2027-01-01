/* Lecture 1 — "The frontier language-model lifecycle" lecture deck.
 * Minimal-text visual support for class: the web lecture carries the prose.
 * Style: white background, tech-oriented, course violet accent.
 */
const pptxgen = require("pptxgenjs");
const fs = require("fs");

const PUB = "/home/aayrapetyan/data4ai/public/lecture-1";
const LOGO = (n) => `/home/aayrapetyan/data4ai/presentations/assets/logos/${n}.png`;

// palette — course-site accent violet on white
const INK = "111827", MUTED = "6B7280", FAINT = "9CA3AF";
const ACCENT = "7253ED", ACCENT_DK = "5B3FD4", TINT = "F2EFFE";
const HAIR = "E5E7EB", CODE_BG = "F6F7F9", SLATE = "334155", TEAL = "087F6D";
const F = "Segoe UI", MONO = "Courier New";

const W = 13.33, H = 7.5, M = 0.5;

// --- market data (from app/ai-market-weekly-data.ts, JSON body) ---
const marketRaw = fs.readFileSync("/home/aayrapetyan/data4ai/app/ai-market-weekly-data.ts", "utf8").match(/=\s*(\{.*\})\s*;\s*$/s);
const marketData = JSON.parse(marketRaw[1]);
const TICKERS = [
  ["NVDA", "Nvidia", ACCENT], ["INTC", "Intel", "177184"], ["MU", "Micron", "B45D2F"],
  ["WDC", "Western Digital", "4D6FA9"], ["STX", "Seagate", "4F8247"], ["SPY", "S&P 500 ETF", "99959F"],
];
function marketSeries() {
  return TICKERS.map(([id, name]) => {
    const rows = marketData[id];
    const base = rows[0].close;
    const labels = [], values = [];
    let lastYear = "";
    rows.forEach((r, i) => {
      const yr = r.date.slice(0, 4);
      const keep = i % 4 === 0 || i === rows.length - 1 || (r.date.slice(5, 7) === "01" && yr !== lastYear);
      if (!keep) return;
      if (r.date.slice(5, 7) === "01" && yr !== lastYear) lastYear = yr;
      labels.push(r.date.slice(5, 7) === "01" ? yr : "");
      values.push(Math.round(((r.close / base - 1) * 100) * 10) / 10);
    });
    return { name, labels, values };
  });
}

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "Data for AI";
pres.title = "Lecture 1 — The frontier language-model lifecycle";

let pageNo = 0;
function slide(kicker, title, notes) {
  const s = pres.addSlide();
  s.background = { color: "FFFFFF" };
  pageNo++;
  if (kicker) s.addText(kicker, { x: M, y: 0.38, w: 9, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 3, margin: 0 });
  if (title) s.addText(title, { x: M, y: 0.68, w: W - 2 * M, h: 0.62, fontFace: F, fontSize: 30, bold: true, color: INK, margin: 0, valign: "top" });
  if (pageNo > 1) s.addText(String(pageNo).padStart(2, "0"), { x: W - 1.0, y: 7.06, w: 0.5, h: 0.3, fontFace: F, fontSize: 12, color: FAINT, align: "right", margin: 0 });
  if (notes) s.addNotes(notes);
  return s;
}
function srcLine(s, text, y = 7.06) {
  s.addText(text, { x: M, y, w: 10.5, h: 0.3, fontFace: F, fontSize: 12, color: FAINT, margin: 0 });
}
function framed(s, path, x, y, w, h) {
  s.addImage({ path, x, y, w, h });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { type: "none" }, line: { color: HAIR, width: 1 } });
}
function chip(s, text, x, y, w, opts = {}) {
  s.addText(text, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.05, x, y, w, h: 0.34, fill: { color: opts.fill || TINT }, line: { type: "none" }, fontFace: F, fontSize: 12, bold: true, color: opts.color || ACCENT_DK, align: "center", valign: "middle", margin: 0, charSpacing: 1 });
}
function arrow(s, x, y, w) {
  s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color: ACCENT, width: 2, endArrowType: "triangle" } });
}
const SITE = "https://alcray.github.io/data4ai/";
function tryLink(s) {
  s.addText("→ try it live", { x: W - 3.0, y: 0.36, w: 2.5, h: 0.3, fontFace: F, fontSize: 12.5, bold: true, color: ACCENT, align: "right", margin: 0, hyperlink: { url: SITE, tooltip: "Open the interactive version on the course site" } });
}

/* ------------------------------------------------ 01 · title */
{
  const s = slide(null, null, "Lecture 1 of 16. The lecture follows 2022–2026 model releases as a map of the training lifecycle: every product jump traces to data, optimization, evaluation, inference, or system design.");
  s.addText("DATA FOR AI · LECTURE 1 OF 16", { x: 0.9, y: 1.75, w: 9, h: 0.35, fontFace: F, fontSize: 13, bold: true, color: ACCENT, charSpacing: 3, margin: 0 });
  s.addText([
    { text: "The frontier ", options: { color: INK } },
    { text: "language-model lifecycle", options: { color: ACCENT } },
  ], { x: 0.9, y: 2.25, w: 11.4, h: 1.9, fontFace: F, fontSize: 54, bold: true, margin: 0, lineSpacingMultiple: 1.05 });
  const lw = 0.34, n = 13, x0 = 0.9, step = (11.53 - n * lw) / (n - 1);
  ["openai", "anthropic", "google", "meta", "xai", "deepseek", "kimi", "qwen", "zai", "mistral", "minimax", "nvidia", "microsoft"].forEach((l, i) => {
    s.addImage({ path: LOGO(l), x: x0 + i * step, y: 5.6, w: lw, h: lw });
  });
}

/* ------------------------------------------------ 02 · objectives */
{
  const s = slide("LECTURE 1 · OBJECTIVES", "What you should be able to do", "Six objectives; the studio exercise later reconstructs a full model lineage from public evidence.");
  const items = [
    "Reconstruct the model lifecycle",
    "Explain the ChatGPT discontinuity",
    "Describe the RLHF pipeline",
    "Interpret benchmark scores",
    "Place releases on one timeline",
    "Evidence vs. lineage speculation",
  ];
  items.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.55 + col * 6.4, y = 2.05 + row * 1.62;
    s.addText(String(i + 1).padStart(2, "0"), { x, y, w: 0.85, h: 0.6, fontFace: F, fontSize: 28, bold: true, color: ACCENT, margin: 0 });
    s.addText(t, { x: x + 0.95, y: y + 0.05, w: 5.3, h: 0.6, fontFace: F, fontSize: 19, color: INK, margin: 0 });
    if (row < 2) s.addShape(pres.shapes.LINE, { x: x + 0.95, y: y + 1.28, w: 5.3, h: 0, line: { color: HAIR, width: 0.75 } });
  });
}

/* ------------------------------------------------ 03 · lifecycle */
{
  const s = slide("LECTURE 1 · THE LIFECYCLE", "A release compresses six linked stages", "Walk the six stages, then stress that they form a graph: evaluation feeds the next data mixture, post-training failures create new demonstrations, release incidents trigger new filters or checkpoints. Details on the course page.");
  const stages = ["Corpus construction", "Representation & architecture", "Pretraining", "Evaluation", "Post-training", "Release"];
  const bw = 3.6, bh = 1.15, gx = 0.27, x0 = (W - 3 * bw - 2 * gx) / 2, y1 = 2.05, y2 = 3.9;
  stages.forEach((name, i) => {
    const row = i < 3 ? 0 : 1, k = i % 3;
    const x = x0 + k * (bw + gx), y = row === 0 ? y1 : y2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: bw, h: bh, rectRadius: 0.07, fill: { color: "FFFFFF" }, line: { color: HAIR, width: 1 } });
    s.addShape(pres.shapes.OVAL, { x: x + 0.24, y: y + bh / 2 - 0.18, w: 0.36, h: 0.36, fill: { color: ACCENT }, line: { type: "none" } });
    s.addText(String(i + 1), { x: x + 0.24, y: y + bh / 2 - 0.18, w: 0.36, h: 0.36, fontFace: F, fontSize: 14, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
    s.addText(name, { x: x + 0.76, y: y + 0.14, w: bw - 0.95, h: bh - 0.28, fontFace: F, fontSize: 17.5, bold: true, color: INK, valign: "middle", margin: 0, lineSpacingMultiple: 0.98 });
  });
  const x4c = x0 + bw / 2, xR = x0 + 3 * bw + 2 * gx, yMid3 = y1 + bh / 2, yLow = y2 + bh + 0.3;
  // feedback elbow: out of stage 3's right side, down outside the grid, left under row 2, up into stage 4
  s.addShape(pres.shapes.LINE, { x: xR, y: yMid3, w: 12.69 - xR, h: 0, line: { color: ACCENT, width: 1.75, dashType: "dash" } });
  s.addShape(pres.shapes.LINE, { x: 12.69, y: yMid3, w: 0, h: yLow - yMid3, line: { color: ACCENT, width: 1.75, dashType: "dash" } });
  s.addShape(pres.shapes.LINE, { x: x4c, y: yLow, w: 12.69 - x4c, h: 0, line: { color: ACCENT, width: 1.75, dashType: "dash" } });
  s.addShape(pres.shapes.LINE, { x: x4c, y: y2 + bh, w: 0, h: yLow - (y2 + bh), flipV: true, line: { color: ACCENT, width: 1.75, dashType: "dash", endArrowType: "triangle" } });
  arrow(s, x0 + bw + 0.03, y1 + bh / 2, gx - 0.06);
  arrow(s, x0 + bw + gx + bw + 0.03, y1 + bh / 2, gx - 0.06);
  arrow(s, x0 + bw + 0.03, y2 + bh / 2, gx - 0.06);
  arrow(s, x0 + bw + gx + bw + 0.03, y2 + bh / 2, gx - 0.06);
  s.addText([
    { text: "A graph, not an assembly line", options: { bold: true, color: INK } },
    { text: " — every stage feeds back.", options: { color: MUTED } },
  ], { x: M, y: 5.75, w: W - 2 * M, h: 0.45, fontFace: F, fontSize: 16, align: "center", margin: 0 });
}

/* ------------------------------------------------ 04 · ChatGPT moment */
{
  const s = slide("LECTURE 1 · NOVEMBER 2022", "The ChatGPT moment", "ChatGPT: GPT-3.5-series dialogue product, 30 Nov 2022. Instruction tuning plus RLHF (InstructGPT recipe). The ingredients had predecessors; the frictionless interface created the discontinuity.");
  const facts = [
    ["30 November 2022", "GPT-3.5 behind a chat interface"],
    ["Instruction tuning", "requests become tasks"],
    ["RLHF", "the InstructGPT recipe"],
  ];
  facts.forEach(([h, d], i) => {
    const y = 1.9 + i * 1.3;
    s.addText(h, { x: 0.55, y, w: 5.9, h: 0.42, fontFace: F, fontSize: 20, bold: true, color: INK, margin: 0 });
    s.addText(d, { x: 0.55, y: y + 0.46, w: 5.9, h: 0.4, fontFace: F, fontSize: 14.5, color: MUTED, margin: 0 });
  });
  s.addText("The interface was the discontinuity.", { x: 0.55, y: 6.0, w: 5.9, h: 0.45, fontFace: F, fontSize: 17, bold: true, color: ACCENT, margin: 0 });
  framed(s, `${PUB}/sam-altman-chatgpt-launch.png`, 6.95, 1.8, 5.85, 3.15);
  s.addText("x.com/sama · 30 Nov 2022", { x: 6.95, y: 5.08, w: 5.85, h: 0.3, fontFace: F, fontSize: 12, color: FAINT, margin: 0 });
}

/* ------------------------------------------------ 05 · base vs instruction-tuned */
{
  const s = slide("LECTURE 1 · THE CHATGPT MOMENT", "From completing text to answering requests", "Interface example, not a guarantee: base models continue text; instruction tuning makes the request-response pattern explicit and reliable.");
  const panel = (x, label, labColor, rows) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.9, w: 5.85, h: 3.6, rectRadius: 0.08, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
    s.addText(label, { x: x + 0.32, y: 2.3, w: 5.2, h: 0.3, fontFace: F, fontSize: 12.5, bold: true, color: labColor, charSpacing: 1.5, margin: 0 });
    rows.forEach(([k, v, vc], i) => {
      s.addText([
        { text: k + "  ", options: { color: FAINT, bold: false } },
        { text: v, options: { color: vc || INK, bold: vc === ACCENT } },
      ], { x: x + 0.32, y: 3.0 + i * 0.85, w: 5.25, h: 0.55, fontFace: MONO, fontSize: 16, margin: 0 });
    });
  };
  panel(0.55, "BASE MODEL — COMPLETES TEXT", SLATE, [["Prompt:", "The capital of France is", INK], ["Continuation:", "Paris.", INK]]);
  panel(6.95, "INSTRUCTION-TUNED — ANSWERS", ACCENT, [["User:", "What is the capital of France?", INK], ["Assistant:", "Paris.", ACCENT]]);
  arrow(s, 6.48, 3.7, 0.42);
}

/* ------------------------------------------------ 06 · one shared interface */
{
  const s = slide("LECTURE 1 · THE CHATGPT MOMENT", "One instruction replaces the task-specific pipeline", "Read the table row by row: each classical task needed its own labeled data and system; the same work becomes an instruction to one model.");
  const hdr = (t) => ({ text: t, options: { bold: true, color: INK, border: [{ type: "none" }, { type: "none" }, { pt: 1, color: INK }, { type: "none" }] } });
  const c1 = (t) => ({ text: t, options: { bold: true, color: INK, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  const c3 = (t) => ({ text: t, options: { italic: true, color: ACCENT_DK, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  s.addTable([
    [hdr("Classical task"), hdr("Instruction to one model")],
    [c1("Sentence classification"), c3("“Label each review positive, neutral, or negative.”")],
    [c1("Information extraction"), c3("“Extract the parties, dates, and payment terms as JSON.”")],
    [c1("Summarization"), c3("“Summarize this for a lawyer in five bullets.”")],
    [c1("Question answering"), c3("“Answer from this passage and cite the supporting sentence.”")],
    [c1("Translation & rewriting"), c3("“Ask for language, tone, audience, and constraints together.”")],
  ], { x: 0.55, y: 1.85, w: 12.2, colW: [3.4, 8.8], fontFace: F, fontSize: 14, valign: "middle", margin: 0.09, rowH: [0.48, 0.68, 0.68, 0.68, 0.68, 0.68], border: { type: "none" } });
  s.addText([
    { text: "Task, format, audience, constraints — in ", options: { color: INK } },
    { text: "ordinary language.", options: { bold: true, color: ACCENT } },
  ], { x: 0.55, y: 6.35, w: 12.2, h: 0.45, fontFace: F, fontSize: 16, margin: 0 });
}

/* ------------------------------------------------ 07 · RLHF */
{
  const s = slide("LECTURE 1 · RLHF", "Teaching a model what people prefer", "InstructGPT recipe: demonstrations, SFT, rankings, reward model, PPO. Ranking turns vague goals into comparisons people can make directly.");
  const steps = ["Demonstrations", "Supervised fine-tuning", "Rankings", "Reward model", "Policy optimization"];
  const bw = 2.3, gap = 0.14, x0 = (W - 5 * bw - 4 * gap) / 2, y = 2.0, bh = 1.5;
  steps.forEach((name, i) => {
    const x = x0 + i * (bw + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: bw, h: bh, rectRadius: 0.07, fill: { color: i === 3 ? TINT : "FFFFFF" }, line: { color: i === 3 ? ACCENT : HAIR, width: 1 } });
    s.addText(String(i + 1), { x: x + 0.18, y: y + 0.16, w: 0.4, h: 0.35, fontFace: F, fontSize: 15, bold: true, color: ACCENT, margin: 0 });
    s.addText(name, { x: x + 0.18, y: y + 0.56, w: bw - 0.36, h: 0.8, fontFace: F, fontSize: 15.5, bold: true, color: INK, margin: 0, lineSpacingMultiple: 1.0 });
    if (i < 4) arrow(s, x + bw + 0.01, y + bh / 2, gap - 0.02);
  });
  s.addText([
    { text: "r", options: { italic: true } }, { text: "φ", options: { subscript: true, italic: true } },
    { text: "(x, y" }, { text: "A", options: { subscript: true } },
    { text: ")  >  r", options: {} }, { text: "φ", options: { subscript: true, italic: true } },
    { text: "(x, y" }, { text: "B", options: { subscript: true } }, { text: ")" },
  ], { x: 0.55, y: 4.35, w: 12.2, h: 0.55, fontFace: F, fontSize: 24, bold: true, color: ACCENT, align: "center", margin: 0 });
  s.addText("Vague goals  →  comparisons people can make", { x: 0.55, y: 5.2, w: 12.2, h: 0.4, fontFace: F, fontSize: 15, color: MUTED, align: "center", margin: 0 });
}

/* ------------------------------------------------ 08 · preference is not truth */
{
  const s = slide("LECTURE 1 · PREFERENCE VS TRUTH", "Preference is not truth", "Reward models estimate annotator preference; if the protocol rewards confidence or length, optimization yields sycophancy, verbosity, reward hacking. The Eiffel Tower pair shows a fluent hallucination beating a correct refusal of a false premise.");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.55, y: 1.75, w: 5.15, h: 3.6, rectRadius: 0.08, fill: { color: TINT }, line: { type: "none" } });
  s.addText("A reward model learns preference — not truth.", { x: 0.9, y: 2.15, w: 4.5, h: 0.85, fontFace: F, fontSize: 18, bold: true, color: INK, margin: 0, lineSpacingMultiple: 1.1 });
  const bu = () => ({ code: "2013", indent: 13 });
  s.addText([
    { text: "sycophancy", options: { bullet: bu(), bold: true, color: ACCENT_DK, breakLine: true } },
    { text: "verbosity", options: { bullet: bu(), bold: true, color: ACCENT_DK, breakLine: true } },
    { text: "reward hacking", options: { bullet: bu(), bold: true, color: ACCENT_DK } },
  ], { x: 0.95, y: 3.35, w: 4.4, h: 1.6, fontFace: F, fontSize: 16, paraSpaceAfter: 10, margin: 0 });
  s.addText([
    { text: "Prompt:  ", options: { bold: true, color: FAINT } },
    { text: "When was the Eiffel Tower moved from Paris to Lyon?", options: { color: INK } },
  ], { x: 6.1, y: 1.85, w: 6.7, h: 0.35, fontFace: F, fontSize: 14, margin: 0 });
  const answer = (y, tag, tagFill, tagColor, text, verdict) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.1, y, w: 6.7, h: 2.1, rectRadius: 0.07, fill: { color: "FFFFFF" }, line: { color: HAIR, width: 1 } });
    chip(s, tag, 6.35, y + 0.25, 2.35, { fill: tagFill, color: tagColor });
    s.addText(text, { x: 6.35, y: y + 0.75, w: 6.2, h: 0.75, fontFace: F, fontSize: 13.5, color: INK, margin: 0, lineSpacingMultiple: 1.12 });
    s.addText(verdict, { x: 6.35, y: y + 1.58, w: 6.2, h: 0.35, fontFace: F, fontSize: 13.5, bold: true, color: SLATE, margin: 0 });
  };
  answer(2.5, "FALSE PREMISE", "F3F4F6", FAINT, "“It was moved in 1987 for the Lyon World Exposition, then rebuilt beside the Rhône.”", "Answer A — confident, and false.");
  answer(4.85, "BETTER RESPONSE", TINT, ACCENT_DK, "“It was not moved to Lyon. The Eiffel Tower has remained in Paris since it opened in 1889.”", "Answer B — checks the premise.");
}

/* ------------------------------------------------ 09 · position bias */
{
  const s = slide("LECTURE 1 · PREFERENCE VS TRUTH", "Same answers, swapped slots — different verdict", "FairEval experiment: 80 prompts, each LLM judge scored both orders. GPT-4 favored slot 1, ChatGPT favored slot 2. Fix: balanced position calibration.");
  s.addText("Vicuna-13B win rate (%) by slot order", { x: 0.55, y: 1.62, w: 6.8, h: 0.3, fontFace: F, fontSize: 12.5, color: MUTED, margin: 0 });
  s.addChart(pres.charts.BAR, [
    { name: "Answer in slot 1", labels: ["GPT-4 as judge", "ChatGPT as judge"], values: [51.3, 2.5] },
    { name: "Answer in slot 2", labels: ["GPT-4 as judge", "ChatGPT as judge"], values: [23.8, 82.5] },
  ], {
    x: 0.55, y: 2.0, w: 6.8, h: 4.3, barDir: "col", barGapWidthPct: 80,
    chartColors: [ACCENT, SLATE],
    showValue: true, dataLabelFormatCode: '0.0"%"', dataLabelPosition: "outEnd", dataLabelFontSize: 12, dataLabelColor: INK, dataLabelFontFace: F,
    catAxisLabelColor: MUTED, catAxisLabelFontSize: 13, catAxisLabelFontFace: F, catAxisLineColor: HAIR,
    valAxisHidden: false, valAxisMaxVal: 100, valAxisMinVal: 0, valAxisLabelColor: FAINT, valAxisLabelFontSize: 11, valAxisLabelFontFace: F, valAxisLineShow: false, valGridLine: { color: "F1F2F4", size: 0.5 },
    showLegend: true, legendPos: "b", legendFontSize: 12, legendColor: MUTED, legendFontFace: F,
    chartArea: { fill: { color: "FFFFFF" } },
  });
  s.addText("Same 80 answer pairs — both orders.", { x: 7.75, y: 1.9, w: 5.05, h: 0.4, fontFace: F, fontSize: 14.5, color: INK, margin: 0 });
  s.addText([
    { text: "37 / 80", options: { fontSize: 26, bold: true, color: ACCENT, breakLine: true } },
    { text: "order-swap conflicts, GPT-4", options: { fontSize: 12.5, color: MUTED } },
  ], { x: 7.75, y: 2.75, w: 5.05, h: 0.8, fontFace: F, margin: 0 });
  s.addText([
    { text: "66 / 80", options: { fontSize: 26, bold: true, color: ACCENT, breakLine: true } },
    { text: "order-swap conflicts, ChatGPT", options: { fontSize: 12.5, color: MUTED } },
  ], { x: 7.75, y: 3.75, w: 5.05, h: 0.8, fontFace: F, margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.75, y: 4.95, w: 5.05, h: 1.1, rectRadius: 0.07, fill: { color: TINT }, line: { type: "none" } });
  s.addText([
    { text: "Balanced position calibration — ", options: { bold: true, color: ACCENT_DK } },
    { text: "score both orders.", options: { color: SLATE } },
  ], { x: 8.0, y: 5.12, w: 4.55, h: 0.75, fontFace: F, fontSize: 14, margin: 0, lineSpacingMultiple: 1.15 });
  srcLine(s, "Wang et al., 2023 (arXiv:2305.17926)");
}

/* ------------------------------------------------ 10 · GPT-2 staged release */
{
  const s = slide("LECTURE 1 · FEBRUARY 2019", "Before ChatGPT: the GPT-2 staged release", "The Guardian headline records public framing; the often-quoted 'too scary to release' line has no primary source. OpenAI's announcements record the staged process: 117M in Feb 2019, full 1.5B in Nov 2019.");
  framed(s, `${PUB}/guardian-gpt2-2019.png`, 0.55, 1.9, 6.9, 3.39);
  s.addText("The Guardian — 14 Feb 2019 · theguardian.com", { x: 0.55, y: 5.42, w: 6.9, h: 0.3, fontFace: F, fontSize: 12, color: FAINT, margin: 0 });
  const tx = 7.95;
  s.addShape(pres.shapes.LINE, { x: tx + 0.1, y: 2.15, w: 0, h: 2.7, line: { color: HAIR, width: 1.5 } });
  const entry = (y, date, body) => {
    s.addShape(pres.shapes.OVAL, { x: tx, y: y + 0.05, w: 0.2, h: 0.2, fill: { color: ACCENT }, line: { type: "none" } });
    s.addText(date, { x: tx + 0.4, y, w: 4.4, h: 0.3, fontFace: F, fontSize: 15, bold: true, color: ACCENT, margin: 0 });
    s.addText(body, { x: tx + 0.4, y: y + 0.36, w: 4.4, h: 0.8, fontFace: F, fontSize: 14, color: INK, margin: 0, lineSpacingMultiple: 1.15 });
  };
  entry(2.05, "14 February 2019", "Paper + 117M checkpoint — 1.5B withheld.");
  entry(3.75, "5 November 2019", "Full 1.5B weights + code released.");
  s.addText("Release together — or in stages?", { x: tx, y: 5.75, w: 4.85, h: 0.5, fontFace: F, fontSize: 17, bold: true, color: ACCENT_DK, margin: 0 });
}

/* ------------------------------------------------ 11 · benchmarks */
{
  const s = slide("LECTURE 1 · BENCHMARKS", "Turning “better” into a measurement", "A benchmark is dataset + protocol + metric. The score depends on seven inputs; change any of them and the result changes. GSM8K and MATH show what grading actually extracts.");
  s.addText("score  =  f (", { x: 0.75, y: 1.85, w: 2.2, h: 0.42, fontFace: MONO, fontSize: 18, bold: true, color: INK, margin: 0, valign: "middle" });
  const chips = [["checkpoint", 1.5], ["prompt", 1.0], ["sampling", 1.2], ["tools", 0.85], ["budget", 1.0], ["grader", 1.0], ["dataset version", 1.95]];
  let cx = 3.0;
  chips.forEach(([t, w]) => { chip(s, t, cx, 1.89, w); cx += w + 0.12; });
  s.addText(")", { x: cx, y: 1.85, w: 0.4, h: 0.42, fontFace: MONO, fontSize: 18, bold: true, color: INK, margin: 0, valign: "middle" });
  const spec = (x, head, sub, lines) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 3.1, w: 5.85, h: 3.0, rectRadius: 0.08, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
    s.addText([{ text: head, options: { bold: true, color: INK } }, { text: "  ·  " + sub, options: { color: FAINT } }], { x: x + 0.3, y: 3.42, w: 5.3, h: 0.3, fontFace: F, fontSize: 14, margin: 0 });
    s.addText(lines.map((l, i) => ({ text: l.t, options: { color: l.c || SLATE, bold: !!l.b, breakLine: i < lines.length - 1 } })), { x: x + 0.3, y: 3.95, w: 5.3, h: 1.95, fontFace: MONO, fontSize: 14.5, margin: 0, lineSpacingMultiple: 1.4 });
  };
  spec(0.55, "GSM8K", "8,500 problems", [
    { t: "A quarter of 48 is 48/4 = 12." },
    { t: "The number is 12 + 15 = 27." },
    { t: "#### 27", b: true, c: ACCENT_DK },
  ]);
  spec(6.95, "MATH", "12,500 problems", [
    { t: "1/(1 − cos²θ) = 5  →  cos²θ = 4/5" },
    { t: "cos 2θ = 2·cos²θ − 1 = 3/5" },
    { t: "\\boxed{3/5}", b: true, c: ACCENT_DK },
  ]);
}

/* ------------------------------------------------ 12 · metric table */
{
  const s = slide("LECTURE 1 · BENCHMARKS", "Match the metric to the task", "An exact math answer, a multiple-choice label, a runnable program, and a preferred chat response are different objects — their scores must not be compared across rows.");
  const hdr = (t) => ({ text: t, options: { bold: true, color: INK, border: [{ type: "none" }, { type: "none" }, { pt: 1, color: INK }, { type: "none" }] } });
  const c1 = (t) => ({ text: t, options: { bold: true, color: INK, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  const c2 = (t) => ({ text: t, options: { color: ACCENT_DK, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  const c3 = (t) => ({ text: t, options: { color: MUTED, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  s.addTable([
    [hdr("Task family"), hdr("Benchmarks"), hdr("Protocol")],
    [c1("Final-answer mathematics"), c2("GSM8K · MATH"), c3("exact match · majority@k")],
    [c1("Multiple choice"), c2("MMLU · GPQA"), c3("accuracy")],
    [c1("Program synthesis"), c2("HumanEval"), c3("pass@k")],
    [c1("Repository repair"), c2("SWE-bench Verified"), c3("resolved rate")],
    [c1("Chat preference"), c2("LMArena"), c3("blind pairwise wins → rating")],
  ], { x: 0.55, y: 1.9, w: 12.2, colW: [3.6, 3.6, 5.0], fontFace: F, fontSize: 14, valign: "middle", margin: 0.09, rowH: [0.48, 0.68, 0.68, 0.68, 0.68, 0.68], border: { type: "none" } });
  s.addText([
    { text: "No row means ", options: { color: INK } },
    { text: "“general intelligence.”", options: { bold: true, color: ACCENT } },
  ], { x: 0.55, y: 6.35, w: 12.2, h: 0.45, fontFace: F, fontSize: 16, margin: 0 });
}

/* ------------------------------------------------ 13 · benchmark lies */
{
  const s = slide("LECTURE 1 · BENCHMARKS", "What can make a benchmark lie?", "Seven failure modes. The right response is not abandonment: publish reproducible detail and pair public benchmarks with private, frequently refreshed tests.");
  const items = [
    ["Data contamination", "questions in the training data"],
    ["Protocol drift", "unequal tools, tokens, attempts"],
    ["Prompt sensitivity", "a template flips the result"],
    ["Grader failure", "parser or judge mis-scores"],
    ["Selection effects", "favorable runs only"],
    ["Saturation", "everyone passes"],
    ["Hidden uncertainty", "noise looks like a ranking"],
  ];
  items.forEach(([h, d], i) => {
    const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4;
    const x = 0.55 + col * 6.4, y = 2.0 + row * 1.15;
    s.addShape(pres.shapes.RECTANGLE, { x, y: y + 0.11, w: 0.14, h: 0.14, fill: { color: ACCENT }, line: { type: "none" } });
    s.addText(h, { x: x + 0.34, y, w: 5.6, h: 0.34, fontFace: F, fontSize: 16, bold: true, color: INK, margin: 0 });
    s.addText(d, { x: x + 0.34, y: y + 0.38, w: 5.6, h: 0.35, fontFace: F, fontSize: 13, color: MUTED, margin: 0 });
  });
}

/* ------------------------------------------------ 14 · Llama 4 I */
{
  const s = slide("LECTURE 1 · CASE STUDY · APRIL 2025", "Llama 4, part I: a mostly reproduced scorecard", "Model-card benchmarks vs independent runs of the released checkpoint: MMLU-Pro reproduced, GPQA and LiveCodeBench lower. Separate pipelines — evidence about reproducibility, not proof of intent. Protocol changes dwarf these gaps (62.83 five-shot vs 80.5 zero-shot).");
  s.addText("Meta reported vs independent runs", { x: 0.55, y: 1.62, w: 7.3, h: 0.3, fontFace: F, fontSize: 12.5, color: MUTED, margin: 0 });
  s.addChart(pres.charts.BAR, [
    { name: "Meta reported", labels: ["MMLU-Pro", "GPQA Diamond", "LiveCodeBench"], values: [80.5, 69.8, 43.4] },
    { name: "Independent", labels: ["MMLU-Pro", "GPQA Diamond", "LiveCodeBench"], values: [81.0, 67.0, 40.0] },
  ], {
    x: 0.55, y: 2.0, w: 7.3, h: 4.2, barDir: "col", barGapWidthPct: 70,
    chartColors: [ACCENT, SLATE],
    showValue: true, dataLabelFormatCode: "0.0", dataLabelPosition: "outEnd", dataLabelFontSize: 12, dataLabelColor: INK, dataLabelFontFace: F,
    catAxisLabelColor: MUTED, catAxisLabelFontSize: 13, catAxisLabelFontFace: F, catAxisLineColor: HAIR,
    valAxisMaxVal: 100, valAxisMinVal: 0, valAxisLabelColor: FAINT, valAxisLabelFontSize: 11, valAxisLabelFontFace: F, valAxisLineShow: false, valGridLine: { color: "F1F2F4", size: 0.5 },
    showLegend: true, legendPos: "b", legendFontSize: 12, legendColor: MUTED, legendFontFace: F,
    chartArea: { fill: { color: "FFFFFF" } },
  });
  s.addText("Independent − Meta", { x: 8.25, y: 1.9, w: 4.55, h: 0.3, fontFace: F, fontSize: 13, bold: true, color: INK, margin: 0 });
  const delta = (y, v, lab) => {
    s.addText([
      { text: v + "  ", options: { fontSize: 21, bold: true, color: ACCENT } },
      { text: lab, options: { fontSize: 13.5, color: MUTED } },
    ], { x: 8.25, y, w: 4.55, h: 0.42, fontFace: F, margin: 0 });
  };
  delta(2.4, "+0.5 pt", "MMLU-Pro");
  delta(2.95, "−2.8 pt", "GPQA Diamond");
  delta(3.5, "−3.4 pt", "LiveCodeBench");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.25, y: 4.35, w: 4.55, h: 1.5, rectRadius: 0.07, fill: { color: TINT }, line: { type: "none" } });
  s.addText([
    { text: "Protocol trap\n", options: { bold: true, color: ACCENT_DK } },
    { text: "5-shot 62.83  ≠  0-shot 80.5", options: { color: SLATE } },
  ], { x: 8.5, y: 4.55, w: 4.05, h: 1.1, fontFace: F, fontSize: 14, margin: 0, lineSpacingMultiple: 1.25 });
  srcLine(s, "Meta model card · Artificial Analysis via NVIDIA");
}

/* ------------------------------------------------ 15 · Llama 4 II */
{
  const s = slide("LECTURE 1 · CASE STUDY · APRIL 2025", "Llama 4, part II: a score needs a model identity", "The launch promoted an experimental chat variant's Elo as if it were the downloadable checkpoint. Style control shrinks the gap but keeps it. LMArena asked for clarity; Leaderboard Illusion counts 27 private variants. Disclosure failure, not proof of faked results.");
  s.addText("LMArena Elo, same snapshot (9 Apr 2025)", { x: 0.55, y: 1.62, w: 7.3, h: 0.3, fontFace: F, fontSize: 12.5, color: MUTED, margin: 0 });
  s.addChart(pres.charts.BAR, [
    { name: "Public checkpoint (17B Instruct)", labels: ["Raw preference", "Style-controlled"], values: [1272.7, 1251.5] },
    { name: "Experimental chat variant", labels: ["Raw preference", "Style-controlled"], values: [1402.8, 1300.2] },
  ], {
    x: 0.55, y: 2.0, w: 7.3, h: 4.2, barDir: "col", barGapWidthPct: 80,
    chartColors: [SLATE, ACCENT],
    showValue: true, dataLabelFormatCode: "0.0", dataLabelPosition: "outEnd", dataLabelFontSize: 12, dataLabelColor: INK, dataLabelFontFace: F,
    catAxisLabelColor: MUTED, catAxisLabelFontSize: 13, catAxisLabelFontFace: F, catAxisLineColor: HAIR,
    valAxisMaxVal: 1450, valAxisMinVal: 1200, valAxisMajorUnit: 50, valAxisLabelColor: FAINT, valAxisLabelFontSize: 11, valAxisLabelFontFace: F, valAxisLineShow: false, valGridLine: { color: "F1F2F4", size: 0.5 },
    showLegend: true, legendPos: "b", legendFontSize: 12, legendColor: MUTED, legendFontFace: F,
    chartArea: { fill: { color: "FFFFFF" } },
  });
  s.addText([
    { text: "+130.1 Elo", options: { fontSize: 26, bold: true, color: ACCENT, breakLine: true } },
    { text: "raw preference", options: { fontSize: 12.5, color: MUTED } },
  ], { x: 8.25, y: 2.0, w: 4.55, h: 0.9, fontFace: F, margin: 0 });
  s.addText([
    { text: "+48.7 Elo", options: { fontSize: 26, bold: true, color: ACCENT, breakLine: true } },
    { text: "with style control", options: { fontSize: 12.5, color: MUTED } },
  ], { x: 8.25, y: 3.1, w: 4.55, h: 0.9, fontFace: F, margin: 0 });
  s.addText("Elo 1417 = a private variant — not this checkpoint.", { x: 8.25, y: 4.5, w: 4.55, h: 0.85, fontFace: F, fontSize: 15, bold: true, color: INK, margin: 0, lineSpacingMultiple: 1.15 });
  srcLine(s, "LMArena snapshot, 9 Apr 2025 · arXiv:2504.20879");
}

/* ------------------------------------------------ 16 · global ecosystem */
{
  const s = slide("LECTURE 1 · THE GLOBAL PICTURE", "The frontier is concentrated; useful AI is distributed", "Three layers: frontier-scale (US, China), regional/sovereign (Europe, Russia, India), language-centric adaptation (Armenia's HyGPT). Epoch: ~7-month average lag. Distillation crosses borders — provenance is a checkpoint property.");
  const layer = (y, n, head, body) => {
    s.addText(n, { x: 0.55, y, w: 0.5, h: 0.5, fontFace: F, fontSize: 24, bold: true, color: ACCENT, margin: 0 });
    s.addText(head, { x: 1.15, y, w: 7.0, h: 0.35, fontFace: F, fontSize: 16.5, bold: true, color: INK, margin: 0 });
    s.addText(body, { x: 1.15, y: y + 0.4, w: 7.0, h: 0.75, fontFace: F, fontSize: 13.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.2 });
    if (n !== "3") s.addShape(pres.shapes.LINE, { x: 1.15, y: y + 1.32, w: 7.0, h: 0, line: { color: HAIR, width: 0.75 } });
  };
  layer(1.9, "1", "Frontier-scale — US & China", "OpenAI · Anthropic · Google · Meta · xAI · Thinking Machines      Qwen · DeepSeek · ERNIE · Kimi · GLM");
  layer(3.5, "2", "Regional & sovereign", "Mistral · OpenEuroLLM      YandexGPT · GigaChat      Sarvam · BharatGen");
  layer(5.1, "3", "Language-centric adaptation", "HyGPT — Gemma 2 9B + ~10B Armenian tokens");
  s.addText([
    { text: "~7 months", options: { fontSize: 42, bold: true, color: ACCENT, breakLine: true } },
    { text: "best Chinese model behind best US — Epoch AI", options: { fontSize: 12.5, color: MUTED } },
  ], { x: 8.75, y: 1.95, w: 4.05, h: 1.75, fontFace: F, margin: 0, lineSpacingMultiple: 1.15 });
  const lw = 0.3, names = ["openai", "anthropic", "google", "meta", "xai", "deepseek", "kimi", "qwen", "zai", "mistral", "minimax", "nvidia", "microsoft"];
  names.forEach((n, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    s.addImage({ path: LOGO(n), x: 8.75 + col * 0.82, y: 4.05 + row * 0.5, w: lw, h: lw });
  });
  s.addText([
    { text: "Distillation crosses borders — ", options: { bold: true, color: INK } },
    { text: "R1 distills built on Qwen and Llama.", options: { color: MUTED } },
  ], { x: 0.55, y: 6.55, w: 12.2, h: 0.45, fontFace: F, fontSize: 14, margin: 0 });
}

/* ------------------------------------------------ 17 · open vs open-weight vs closed */
{
  const s = slide("LECTURE 1 · OPENNESS", "Open source, open weights, or closed", "Labels describe what is released, not capability. Practical test: downloadable parameters plus insufficient materials to recreate training = open-weight, not open source.");
  const card = (x, title, body, ex) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.9, w: 3.95, h: 3.4, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: HAIR, width: 1 } });
    s.addText(title, { x: x + 0.3, y: 2.25, w: 3.35, h: 0.65, fontFace: F, fontSize: 18, bold: true, color: INK, margin: 0, lineSpacingMultiple: 1.0 });
    s.addText(body, { x: x + 0.3, y: 3.05, w: 3.35, h: 0.75, fontFace: F, fontSize: 14.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.18 });
    s.addText(ex, { x: x + 0.3, y: 4.55, w: 3.35, h: 0.55, fontFace: F, fontSize: 13.5, bold: true, color: ACCENT_DK, margin: 0, lineSpacingMultiple: 1.15 });
  };
  card(0.55, "Open source AI", "parameters + code + data", "OLMo 2");
  card(4.69, "Open weights", "downloadable parameters", "Llama · Qwen · DeepSeek");
  card(8.83, "Closed / proprietary", "API only", "GPT · Claude · Gemini");
  s.addText([
    { text: "Downloadable  ≠  recreatable  →  call it ", options: { color: INK } },
    { text: "open-weight", options: { bold: true, color: ACCENT } },
    { text: ".", options: { color: INK } },
  ], { x: 0.55, y: 5.95, w: 12.2, h: 0.5, fontFace: F, fontSize: 16, align: "center", margin: 0 });
}

/* ------------------------------------------------ 18 · release cadence */
{
  const s = slide("LECTURE 1 · ONE TIMELINE, MANY FAMILIES", "The tempo changed: generations → point updates", "Release cadence, not capability: every dot is a dated public release. Once or twice a year has become families, previews, specialists, and point updates weeks or days apart.");
  const X0 = 2.15, X1 = 12.75, T0 = Date.UTC(2022, 10, 30), T1 = Date.UTC(2026, 8, 2);
  const xd = (d) => X0 + ((d - T0) / (T1 - T0)) * (X1 - X0);
  const lanes = [
    { name: "OpenAI", logo: "openai", rel: [[2022, 11, 30, "ChatGPT", "b"], [2023, 2, 14, "GPT-4", "a"], [2024, 4, 13, "GPT-4o", "a"], [2024, 8, 12, "o1", "a"], [2025, 7, 7, "GPT-5", "a"], [2026, 3, 23], [2026, 6, 9, "GPT-5.6", "a"]] },
    { name: "Anthropic", logo: "anthropic", rel: [[2023, 2, 14, "Claude", "a"], [2024, 2, 4, "Claude 3", "a"], [2025, 4, 22, "Claude 4", "a"], [2026, 1, 5, "Opus 4.6", "a"], [2026, 6, 30, "Sonnet 5", "a"], [2026, 7, 24, "Opus 5", "b"]] },
    { name: "Google", logo: "google", rel: [[2023, 11, 6, "Gemini 1.0", "a"], [2024, 1, 15, "1.5 Pro", "b"], [2024, 11, 11, "2.0 Flash", "a"], [2025, 2, 25, "2.5 Pro", "a"], [2025, 10, 18, "Gemini 3", "a"], [2026, 8, 2, "3.8", "b"]] },
    { name: "Meta", logo: "meta", rel: [[2023, 1, 24, "LLaMA", "a"], [2023, 6, 18, "Llama 2", "a"], [2024, 3, 18, "Llama 3", "a"], [2025, 3, 5, "Llama 4", "a"], [2026, 3, 8, "Muse Spark", "a"], [2026, 6, 7]] },
    { name: "xAI", logo: "xai", rel: [[2023, 10, 3, "Grok", "a"], [2025, 1, 17, "Grok 3", "a"], [2025, 6, 9, "Grok 4", "a"], [2026, 6, 16, "Grok 4.5", "a"], [2026, 7, 12, "Grok 4.6", "b"]] },
    { name: "DeepSeek", logo: "deepseek", rel: [[2024, 11, 26, "V3", "a"], [2025, 0, 20, "R1", "b"], [2025, 7, 21, "V3.1", "a"], [2026, 3, 24, "V4 Pro / Flash", "a"]] },
    { name: "Qwen", logo: "qwen", rel: [[2023, 7, 3, "Qwen", "a"], [2024, 8, 19, "Qwen2.5", "a"], [2025, 3, 28, "Qwen3", "a"], [2026, 1, 16, "Qwen3.5", "a"], [2026, 7, 2, "3.8 Max", "b"]] },
    { name: "Mistral", logo: "mistral", rel: [[2023, 8, 27, "Mistral 7B", "a"], [2023, 11, 11, "Mixtral", "b"], [2024, 6, 24, "Large 2", "a"], [2025, 11, 2, "Mistral 3", "a"], [2026, 7, 30, "Codestral", "b"]] },
  ];
  const top = 1.85, laneH = 0.55;
  [2023, 2024, 2025, 2026].forEach((yr) => {
    const x = xd(Date.UTC(yr, 0, 1));
    s.addShape(pres.shapes.LINE, { x, y: top, w: 0, h: laneH * 8, line: { color: "F1F2F4", width: 0.75 } });
    s.addText(String(yr), { x: x - 0.4, y: top + laneH * 8 + 0.06, w: 0.8, h: 0.25, fontFace: F, fontSize: 12, color: FAINT, align: "center", margin: 0 });
  });
  s.addText("2 Sep 2026", { x: X1 - 1.2, y: top + laneH * 8 + 0.06, w: 1.2, h: 0.25, fontFace: F, fontSize: 12, color: FAINT, align: "right", margin: 0 });
  lanes.forEach((p, i) => {
    const cy = top + laneH * i + laneH / 2;
    s.addShape(pres.shapes.LINE, { x: X0, y: cy, w: X1 - X0, h: 0, line: { color: HAIR, width: 0.75 } });
    s.addImage({ path: LOGO(p.logo), x: 0.62, y: cy - 0.15, w: 0.3, h: 0.3 });
    s.addText(p.name, { x: 1.0, y: cy - 0.12, w: 1.1, h: 0.26, fontFace: F, fontSize: 12.5, bold: true, color: INK, margin: 0 });
    p.rel.forEach(([yy, mm, dd, label, pos]) => {
      const x = xd(Date.UTC(yy, mm, dd));
      s.addShape(pres.shapes.OVAL, { x: x - 0.055, y: cy - 0.055, w: 0.11, h: 0.11, fill: { color: ACCENT }, line: { type: "none" } });
      const ly = pos === "a" ? cy - 0.36 : cy + 0.1;
      s.addText(label, { x: x - 0.6, y: ly, w: 1.2, h: 0.24, fontFace: F, fontSize: 12, color: SLATE, align: "center", margin: 0 });
    });
  });
  s.addText([
    { text: "● ", options: { color: ACCENT, bold: true } },
    { text: "major releases · provider announcements", options: { color: FAINT } },
  ], { x: 0.55, y: 6.58, w: 12.2, h: 0.26, fontFace: F, fontSize: 12, margin: 0 });
  s.addText("Generations  →  point updates, weeks apart.", { x: 0.55, y: 6.9, w: 11.0, h: 0.28, fontFace: F, fontSize: 14, bold: true, color: INK, margin: 0 });
}

/* ------------------------------------------------ 18b · 2026 view */
{
  const s = slide("LECTURE 1 · THE 2026 VIEW", "One year, thirteen families", "2026 alone: same-day families (GPT-5.5/Pro/Instant, V4 Pro/Flash), new generations (Sonnet 5, Opus 5, Gemini 3.8, Kimi K3, MiniMax M3), restricted cyber variants (GPT-5.6-Cyber), and the new lanes — MiniMax, NVIDIA Nemotron, Microsoft Phi/MAI. Every dot is a dated release from provider announcements.");
  const X0 = 2.15, X1 = 12.75, T0 = Date.UTC(2026, 0, 1), T1 = Date.UTC(2026, 8, 2);
  const xd = (d) => X0 + ((d - T0) / (T1 - T0)) * (X1 - X0);
  const lanes = [
    { name: "OpenAI", logo: "openai", rel: [[2026, 2, 3], [2026, 3, 23], [2026, 3, 24], [2026, 4, 5], [2026, 6, 9, "GPT-5.6 family", 0, 1], [2026, 7, 10, null, 1]] },
    { name: "Anthropic", logo: "anthropic", rel: [[2026, 1, 17], [2026, 3, 16], [2026, 4, 28], [2026, 5, 9], [2026, 5, 30], [2026, 6, 24, "Opus 5", 0, 1], [2026, 8, 1]] },
    { name: "Google", logo: "google", rel: [[2026, 6, 21], [2026, 7, 13], [2026, 7, 26], [2026, 8, 2, "3.8", 0, 1]] },
    { name: "Meta", logo: "meta", rel: [[2026, 3, 8], [2026, 6, 7, "Muse Image / Video", 0, 1], [2026, 6, 9], [2026, 7, 5]] },
    { name: "xAI", logo: "xai", rel: [[2026, 3, 7], [2026, 5, 17], [2026, 6, 16], [2026, 7, 12, "Grok 4.6", 0, 1]] },
    { name: "DeepSeek", logo: "deepseek", rel: [[2026, 3, 24, "V4 Pro / Flash", 0, 1], [2026, 7, 13], [2026, 7, 21]] },
    { name: "Moonshot", logo: "kimi", rel: [[2026, 3, 20], [2026, 5, 12], [2026, 6, 16, "Kimi K3", 0, 1]] },
    { name: "Qwen", logo: "qwen", rel: [[2026, 1, 16], [2026, 3, 15], [2026, 3, 18], [2026, 3, 21], [2026, 7, 2, "3.8 Max", 0, 1], [2026, 7, 26]] },
    { name: "Z.ai", logo: "zai", rel: [[2026, 1, 3], [2026, 1, 12, "GLM-5", 0, 1], [2026, 2, 15], [2026, 3, 7], [2026, 5, 16], [2026, 7, 18]] },
    { name: "Mistral", logo: "mistral", rel: [[2026, 1, 4], [2026, 2, 16, "Small 4", 0, 1], [2026, 4, 22], [2026, 5, 23], [2026, 6, 8], [2026, 6, 30], [2026, 7, 4]] },
    { name: "MiniMax", logo: "minimax", rel: [[2026, 0, 23], [2026, 0, 27], [2026, 0, 28], [2026, 1, 12], [2026, 2, 18], [2026, 3, 10], [2026, 5, 1, "M3", 0, 1], [2026, 6, 31], [2026, 7, 13]] },
    { name: "NVIDIA", logo: "nvidia", rel: [[2026, 2, 11], [2026, 3, 28], [2026, 5, 4, "Nemotron 3 Ultra", 0, 1]] },
    { name: "Microsoft", logo: "microsoft", rel: [[2026, 2, 4], [2026, 2, 19, "MAI-Image-2", 0, 1], [2026, 3, 2]] },
  ];
  const top = 1.72, laneH = 0.36;
  const months = [["Feb", 1], ["Mar", 2], ["Apr", 3], ["May", 4], ["Jun", 5], ["Jul", 6], ["Aug", 7], ["Sep", 8]];
  months.forEach(([lab, mth]) => {
    const x = xd(Date.UTC(2026, mth, 1));
    s.addShape(pres.shapes.LINE, { x, y: top, w: 0, h: laneH * 13, line: { color: "F1F2F4", width: 0.75 } });
    s.addText(lab, { x: x - 0.3, y: top + laneH * 13 + 0.04, w: 0.6, h: 0.24, fontFace: F, fontSize: 12, color: FAINT, align: "center", margin: 0 });
  });
  lanes.forEach((p, i) => {
    const cy = top + laneH * i + laneH / 2;
    s.addShape(pres.shapes.LINE, { x: X0, y: cy, w: X1 - X0, h: 0, line: { color: "EEF0F3", width: 0.75 } });
    s.addImage({ path: LOGO(p.logo), x: 0.62, y: cy - 0.12, w: 0.24, h: 0.24 });
    s.addText(p.name, { x: 0.94, y: cy - 0.11, w: 1.18, h: 0.24, fontFace: F, fontSize: 12, bold: true, color: INK, margin: 0 });
    p.rel.forEach(([yy, mm, dd, label, restricted]) => {
      const x = xd(Date.UTC(yy, mm, dd));
      s.addShape(pres.shapes.OVAL, { x: x - 0.05, y: cy - 0.05, w: 0.1, h: 0.1, fill: { color: restricted ? "FFFFFF" : ACCENT }, line: { color: ACCENT, width: 1.5 } });
      if (!label) return;
      const lx = Math.min(x - 0.85, 13.28 - 1.7); // keep label boxes on-canvas
      s.addText(label, { x: lx, y: cy - 0.325, w: 1.7, h: 0.22, fontFace: F, fontSize: 12, color: SLATE, align: "center", margin: 0 });
    });
  });
  s.addText([
    { text: "● ", options: { color: ACCENT, bold: true } },
    { text: "release   ", options: { color: FAINT } },
    { text: "○ ", options: { color: ACCENT, bold: true } },
    { text: "restricted access   ·   ", options: { color: FAINT } },
    { text: "provider announcements, Jan – Sep 2026", options: { color: FAINT } },
  ], { x: 0.55, y: 6.72, w: 12.2, h: 0.26, fontFace: F, fontSize: 12, margin: 0 });
  s.addText("Same-day families.  New generations.  Cyber variants behind vetted doors.", { x: 0.55, y: 7.0, w: 11.0, h: 0.28, fontFace: F, fontSize: 14, bold: true, color: INK, margin: 0 });
}

/* ------------------------------------------------ 19 · market */
{
  const s = slide("LECTURE 1 · THE MARKET", "The market follows the bottleneck", "Nvidia +24% (May 2023) on a data-center forecast; −16.9% (Jan 2025) in the DeepSeek shock, then $4T by July 2025; the bottleneck then expands to HBM and CPUs. Lesson: optimize the system bottleneck.");
  const ev = (y, n, head, big, small) => {
    s.addText(n, { x: 0.55, y, w: 0.5, h: 0.5, fontFace: F, fontSize: 24, bold: true, color: ACCENT, margin: 0 });
    s.addText(head, { x: 1.15, y, w: 6.5, h: 0.38, fontFace: F, fontSize: 16.5, bold: true, color: INK, margin: 0 });
    s.addText(big, { x: 1.15, y: y + 0.4, w: 6.5, h: 0.42, fontFace: F, fontSize: 20, bold: true, color: ACCENT, margin: 0 });
    s.addText(small, { x: 1.15, y: y + 0.86, w: 6.5, h: 0.35, fontFace: F, fontSize: 12.5, color: MUTED, margin: 0 });
    if (n !== "3") s.addShape(pres.shapes.LINE, { x: 1.15, y: y + 1.36, w: 6.5, h: 0, line: { color: HAIR, width: 0.75 } });
  };
  ev(1.85, "1", "GPU repricing", "+24% in one day", "May 2023 · FY24 data-center revenue $47.5B");
  ev(3.55, "2", "The DeepSeek shock", "−16.9% in one day", "Jan 2025 · $4T market value by July 2025");
  ev(5.25, "3", "The bottleneck expands", "HBM  →  CPUs", "Apr 2026 · memory, storage, and CPUs join the thesis");
  s.addText("Relative price — Jan 2020 = 0%, weekly closes", { x: 6.85, y: 1.62, w: 5.95, h: 0.28, fontFace: F, fontSize: 12, color: MUTED, margin: 0 });
  s.addChart(pres.charts.LINE, marketSeries(), {
    x: 6.85, y: 1.95, w: 5.95, h: 4.25,
    chartColors: TICKERS.map((t) => t[2]),
    lineSize: 2.25, lineSmooth: false, lineDataSymbol: "none",
    catAxisLabelColor: FAINT, catAxisLabelFontSize: 12, catAxisLabelFontFace: F, catAxisLineColor: HAIR,
    valAxisMaxVal: 3600, valAxisMinVal: -100, valAxisMajorUnit: 500, valAxisLabelColor: FAINT, valAxisLabelFontSize: 11, valAxisLabelFontFace: F, valAxisLabelFormatCode: '#,##0"%"', valAxisLineShow: false, valGridLine: { color: "F1F2F4", size: 0.5 },
    showLegend: true, legendPos: "b", legendFontSize: 11, legendColor: MUTED, legendFontFace: F,
    chartArea: { fill: { color: "FFFFFF" } },
  });
  s.addText("Optimize the bottleneck that limits the whole system.", { x: 0.55, y: 6.55, w: 6.0, h: 0.45, fontFace: F, fontSize: 15.5, bold: true, color: INK, margin: 0 });
  tryLink(s);
  srcLine(s, "Weekly closes · Nasdaq historical data");
}

/* ------------------------------------------------ 20 · VLM */
{
  const s = slide("LECTURE 1 · BEYOND TEXT", "A VLM grounds words in image regions", "LLM: text to text. VLM: instruction plus image, output grounds words in regions — boxes drawn on the street scene as in the lecture. Photo: Ultralytics example assets.");
  const ix = 0.55, iy = 1.65, iw = 3.68, ih = 4.9;
  s.addImage({ path: `${PUB}/vlm-street-scene.jpg`, x: ix, y: iy, w: iw, h: ih });
  const box = (l, t, w, h, color, label) => {
    const bx = ix + l * iw, by = iy + t * ih, bw = w * iw, bh = h * ih;
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: by, w: bw, h: bh, fill: { type: "none" }, line: { color, width: 2.25 } });
    const cw = label === "bus" ? 0.52 : 0.88;
    const cx2 = Math.min(bx, ix + iw - cw); // keep the label tab inside the photo
    s.addText(label, { shape: pres.shapes.RECTANGLE, x: cx2, y: by - 0.26, w: cw, h: 0.26, fill: { color }, line: { type: "none" }, fontFace: F, fontSize: 12, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
  };
  box(0.01, 0.22, 0.98, 0.46, ACCENT, "bus");
  box(0.05, 0.37, 0.25, 0.47, TEAL, "person");
  box(0.28, 0.38, 0.15, 0.42, TEAL, "person");
  box(0.82, 0.36, 0.18, 0.47, TEAL, "person");
  s.addText("Ultralytics example assets", { x: 0.55, y: 6.68, w: 4.2, h: 0.3, fontFace: F, fontSize: 12, color: FAINT, margin: 0 });
  const row = (y, tag, tagFill, runs) => {
    s.addText(tag, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.05, x: 4.7, y, w: 0.95, h: 0.4, fill: { color: tagFill }, line: { type: "none" }, fontFace: F, fontSize: 14, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
    s.addText(runs, { x: 5.85, y: y + 0.02, w: 6.95, h: 0.45, fontFace: F, fontSize: 16, margin: 0 });
  };
  row(2.0, "LLM", SLATE, [{ text: "text  →  text", options: { bold: true, color: INK } }]);
  row(2.9, "VLM", ACCENT, [{ text: "instruction + image  →  ", options: { bold: true, color: INK } }, { text: "regions", options: { bold: true, color: ACCENT } }]);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 4.7, y: 4.2, w: 8.1, h: 1.7, rectRadius: 0.08, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
  s.addText([
    { text: "instruction  ", options: { color: FAINT } },
    { text: "“Locate the bus and people.”", options: { color: INK, breakLine: true } },
    { text: "output  ", options: { color: FAINT } },
    { text: "one box on the bus · three on people", options: { color: ACCENT_DK, bold: true } },
  ], { x: 5.0, y: 4.5, w: 7.5, h: 1.1, fontFace: MONO, fontSize: 15, margin: 0, lineSpacingMultiple: 1.5 });
}

/* ------------------------------------------------ 21 · multimodal + VLA */
{
  const s = slide("LECTURE 1 · BEYOND TEXT", "From describing sequences to acting in the world", "Multimodal: video in, text out — the clip is embedded, click to play; the change is visible only across the sequence. VLA: perception becomes an action sequence that changes the physical world (RT-2, OpenVLA).");
  s.addShape(pres.shapes.RECTANGLE, { x: 0.53, y: 1.68, w: 5.04, h: 2.85, fill: { color: "FFFFFF" }, line: { color: HAIR, width: 1 } });
  s.addMedia({
    type: "video",
    path: `${PUB}/multimodal-flower.mp4`,
    x: 0.55, y: 1.7, w: 5.0, h: 2.81,
    cover: "data:image/png;base64," + fs.readFileSync("/home/aayrapetyan/data4ai/presentations/assets/logos/flower-cover.png").toString("base64"),
  });
  s.addText("Multimodal — video in, text out", { x: 0.55, y: 4.85, w: 5.0, h: 0.38, fontFace: F, fontSize: 16.5, bold: true, color: INK, margin: 0 });
  s.addText("“A close-up time-lapse shows a red flower opening from a closed bud.”", { x: 0.55, y: 5.3, w: 5.0, h: 0.8, fontFace: F, fontSize: 14, italic: true, color: ACCENT_DK, margin: 0, lineSpacingMultiple: 1.15 });
  const rx = 6.35, rw = 6.45;
  s.addText("VLA — vision-language-action", { x: rx, y: 1.75, w: rw, h: 0.38, fontFace: F, fontSize: 16.5, bold: true, color: INK, margin: 0 });
  s.addMedia({
    type: "online",
    link: "https://www.youtube.com/embed/7Q-FHj2r4NU",
    x: rx, y: 2.25, w: 4.2, h: 2.36,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: rx, y: 2.25, w: 4.2, h: 2.36, fill: { type: "none" }, line: { color: HAIR, width: 1 } });
  s.addText("“Robohand throwing away trash” — plays from YouTube (online).", { x: rx + 4.4, y: 2.5, w: 2.05, h: 1.9, fontFace: F, fontSize: 12.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.2 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: 4.85, w: rw, h: 0.68, rectRadius: 0.08, fill: { color: TINT }, line: { type: "none" } });
  s.addText([
    { text: "(camera frames, instruction, robot state) → (a" }, { text: "1", options: { subscript: true } },
    { text: ", a" }, { text: "2", options: { subscript: true } },
    { text: ", …, a" }, { text: "T", options: { subscript: true, italic: true } }, { text: ")" },
  ], { x: rx + 0.25, y: 4.85, w: rw - 0.5, h: 0.68, fontFace: F, fontSize: 13, bold: true, color: ACCENT_DK, valign: "middle", margin: 0 });
  s.addText([
    { text: "RT-2", options: { bold: true, color: INK } },
    { text: " web knowledge → robot control   ·   ", options: { color: MUTED } },
    { text: "OpenVLA", options: { bold: true, color: INK } },
    { text: " 7B open VLA", options: { color: MUTED } },
  ], { x: rx, y: 5.75, w: rw, h: 0.4, fontFace: F, fontSize: 13.5, margin: 0 });
  s.addShape(pres.shapes.LINE, { x: rx, y: 4.7, w: rw, h: 0, line: { color: HAIR, width: 0.75 } });
  srcLine(s, "Flower video: MDN CC0 (embedded) · robot demo: YouTube (online)");
}

/* ------------------------------------------------ 22 · takeaways */
{
  const s = slide("LECTURE 1 · CLOSING", "What to remember", "Seven takeaways; next session moves from the lifecycle map to data, training signals, and capability boundaries.");
  const items = [
    "ChatGPT changed the interface",
    "RLHF learns preference, not truth",
    "A score belongs to a protocol",
    "Llama 4: identity + disclosure",
    "Frontier global — value distributed",
    "Bottlenecks keep moving",
    "VLMs ground · multimodal read · VLAs act",
  ];
  items.forEach((t, i) => {
    const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4;
    const x = 0.55 + col * 6.4, y = 2.0 + row * 1.2;
    s.addText(String(i + 1).padStart(2, "0"), { x, y, w: 0.65, h: 0.45, fontFace: F, fontSize: 18, bold: true, color: ACCENT, margin: 0 });
    s.addText(t, { x: x + 0.75, y, w: 5.5, h: 0.5, fontFace: F, fontSize: 16.5, color: INK, margin: 0 });
  });
  s.addText("NEXT — LECTURE 2 · DATA, TRAINING SIGNALS, AND CAPABILITY BOUNDARIES", { x: 0.55, y: 6.55, w: 11, h: 0.35, fontFace: F, fontSize: 12.5, bold: true, color: ACCENT, charSpacing: 2.5, margin: 0 });
}

pres.writeFile({ fileName: "/home/aayrapetyan/data4ai/presentations/lecture-1-frontier-language-model-lifecycle.pptx" }).then(() => console.log("written"));

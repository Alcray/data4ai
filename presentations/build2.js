/* Lecture 2 — "Data, training signals, and capability boundaries" lecture deck.
 * Minimal-text visual support for class: the web lecture carries the prose.
 * Same design system as the Lecture 1 deck: white, course violet, hairlines.
 */
const pptxgen = require("pptxgenjs");
const fs = require("fs");

const LOGO = (n) => `/home/aayrapetyan/data4ai/presentations/assets/logos/${n}.png`;

const INK = "111827", MUTED = "6B7280", FAINT = "9CA3AF";
const ACCENT = "7253ED", ACCENT_DK = "5B3FD4", TINT = "F2EFFE";
const HAIR = "E5E7EB", CODE_BG = "F6F7F9", SLATE = "334155", TEAL = "087F6D";
const F = "Segoe UI", MONO = "Courier New";

const W = 13.33, H = 7.5, M = 0.5;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "Data for AI";
pres.title = "Lecture 2 — Data, training signals, and capability boundaries";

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
function chip(s, text, x, y, w, opts = {}) {
  s.addText(text, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.05, x, y, w, h: opts.h || 0.34, fill: { color: opts.fill || TINT }, line: opts.line || { type: "none" }, fontFace: F, fontSize: opts.fs || 12, bold: true, color: opts.color || ACCENT_DK, align: "center", valign: "middle", margin: 0, charSpacing: 1 });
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
  const s = slide(null, null, "Lecture 2 of 16. Every model capability begins as a data decision: a Wikipedia article, a spoken sentence, a chess game, a robot trajectory, and a human preference all become training records — but they do not provide the same learning signal. A benchmark is data too.");
  s.addText("DATA FOR AI · LECTURE 2 OF 16", { x: 0.9, y: 1.55, w: 9, h: 0.35, fontFace: F, fontSize: 13, bold: true, color: ACCENT, charSpacing: 3, margin: 0 });
  s.addText([
    { text: "Data, training signals, ", options: { color: INK } },
    { text: "capability boundaries", options: { color: ACCENT } },
  ], { x: 0.9, y: 2.05, w: 11.6, h: 1.9, fontFace: F, fontSize: 50, bold: true, margin: 0, lineSpacingMultiple: 1.05 });
  const words = ["observed", "labeled", "synthetic", "embodied", "evaluation"];
  let cx = 0.9;
  const widths = [1.55, 1.45, 1.65, 1.6, 1.85];
  words.forEach((wd, i) => { chip(s, wd, cx, 4.7, widths[i], { h: 0.42, fs: 14 }); cx += widths[i] + 0.22; });
  s.addText("five kinds of data — one vocabulary", { x: 0.9, y: 5.35, w: 8, h: 0.3, fontFace: F, fontSize: 13, color: FAINT, margin: 0 });
}

/* ------------------------------------------------ 02 · objectives */
{
  const s = slide("LECTURE 2 · OBJECTIVES", "What you should be able to do", "Six objectives; the labs let students try next-token prediction, a labeling task, and public benchmark items.");
  const items = [
    "Classify data by four coordinates",
    "Explain how data is stored and found",
    "Distinguish six training signals",
    "Describe how labels are produced",
    "Interpret benchmark claims",
    "Know when an LLM isn't the answer",
  ];
  items.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.55 + col * 6.4, y = 2.05 + row * 1.62;
    s.addText(String(i + 1).padStart(2, "0"), { x, y, w: 0.85, h: 0.6, fontFace: F, fontSize: 28, bold: true, color: ACCENT, margin: 0 });
    s.addText(t, { x: x + 0.95, y: y + 0.05, w: 5.3, h: 0.6, fontFace: F, fontSize: 19, color: INK, margin: 0 });
    if (row < 2) s.addShape(pres.shapes.LINE, { x: x + 0.95, y: y + 1.28, w: 5.3, h: 0, line: { color: HAIR, width: 0.75 } });
  });
}

/* ------------------------------------------------ 03 · origin × supervision */
{
  const s = slide("LECTURE 2 · A FIRST MAP", "Origin × supervision", "Two independent questions: did the record come from an observation or a person, or was it generated? And did someone attach the answer the task needs? Real does not mean correct; synthetic does not mean unlabeled.");
  const cell = (x, y, use, ex) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 4.7, h: 1.85, rectRadius: 0.07, fill: { color: "FFFFFF" }, line: { color: HAIR, width: 1 } });
    s.addText(use, { x: x + 0.28, y: y + 0.22, w: 4.14, h: 0.62, fontFace: F, fontSize: 15.5, bold: true, color: INK, margin: 0, lineSpacingMultiple: 1.05 });
    s.addText(ex, { x: x + 0.28, y: y + 1.0, w: 4.14, h: 0.7, fontFace: F, fontSize: 12.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.12 });
  };
  const x0 = 2.7, cw = 4.7, gap = 0.24;
  ["Unlabeled", "Labeled"].forEach((h, j) => {
    s.addText(h, { x: x0 + j * (cw + gap), y: 1.62, w: cw, h: 0.3, fontFace: F, fontSize: 14, bold: true, color: ACCENT_DK, align: "center", margin: 0, charSpacing: 1.5 });
  });
  ["Observed · human", "Synthetic · simulated"].forEach((r, i) => {
    s.addText(r, { x: 0.55, y: 2.05 + i * 2.09, w: 1.95, h: 1.85, fontFace: F, fontSize: 14, bold: true, color: INK, valign: "middle", margin: 0, lineSpacingMultiple: 1.1 });
  });
  cell(x0, 2.05, "General pretraining", "an Armenian Wikipedia paragraph — the sequence creates its own targets");
  cell(x0 + cw + gap, 2.05, "SFT · classification", "a math question with an expert solution");
  cell(x0, 4.14, "Domain adaptation", "generated documents, after filtering");
  cell(x0 + cw + gap, 4.14, "Distillation · RL", "a generated problem with a verified solution");
  s.addText([
    { text: "Real ≠ correct.   Synthetic ≠ unlabeled.   ", options: { color: INK, bold: true } },
    { text: "A label is relative to the task.", options: { color: MUTED } },
  ], { x: 0.55, y: 6.45, w: 12.2, h: 0.4, fontFace: F, fontSize: 15, align: "center", margin: 0 });
}

/* ------------------------------------------------ 04 · four coordinates */
{
  const s = slide("LECTURE 2 · A FIRST MAP", "One record, four coordinates", "Origin and supervision, plus modality and lifecycle role. The same math problem can be an eval item, an SFT example, or an RL environment — and once a test item enters training, its score no longer measures clean generalization.");
  const coords = [
    ["Origin", "observed or generated"],
    ["Supervision", "answer attached or not"],
    ["Modality", "text · code · audio · video · actions"],
    ["Lifecycle role", "train · validate · evaluate · red-team"],
  ];
  coords.forEach(([h, d], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.9 + col * 5.95, y = 2.0 + row * 1.75;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.55, h: 1.4, rectRadius: 0.07, fill: { color: row === 1 && col === 1 ? TINT : "FFFFFF" }, line: { color: row === 1 && col === 1 ? ACCENT : HAIR, width: 1 } });
    s.addText(h, { x: x + 0.3, y: y + 0.24, w: 4.9, h: 0.4, fontFace: F, fontSize: 17, bold: true, color: INK, margin: 0 });
    s.addText(d, { x: x + 0.3, y: y + 0.72, w: 4.9, h: 0.45, fontFace: F, fontSize: 13.5, color: MUTED, margin: 0 });
  });
  s.addText([
    { text: "Roles move. ", options: { bold: true, color: ACCENT } },
    { text: "A test item that enters training no longer measures generalization.", options: { color: INK } },
  ], { x: 0.9, y: 5.95, w: 11.5, h: 0.45, fontFace: F, fontSize: 15.5, align: "center", margin: 0 });
}

/* ------------------------------------------------ 05 · next-token loss */
{
  const s = slide("LECTURE 2 · UNLABELED DATA", "Unlabeled text trains a base model", "Causal language modeling hides the next token at every position, predicts a distribution, compares with the actual token, updates. No annotator labels topic or sentiment — the sequence supplies its own targets.");
  const tokens = ["The", "capital", "of", "Armenia", "is"];
  let tx = 1.35;
  tokens.forEach((t) => {
    const w = 0.32 + t.length * 0.115;
    s.addText(t, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, x: tx, y: 1.95, w, h: 0.52, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 }, fontFace: MONO, fontSize: 15, color: SLATE, align: "center", valign: "middle", margin: 0 });
    tx += w + 0.14;
  });
  s.addText("?", { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, x: tx, y: 1.95, w: 1.5, h: 0.52, fill: { color: ACCENT }, line: { type: "none" }, fontFace: MONO, fontSize: 15, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
  s.addText("context", { x: 1.35, y: 2.56, w: 3, h: 0.28, fontFace: F, fontSize: 12, color: FAINT, margin: 0 });
  s.addText("target", { x: tx - 0.1, y: 2.56, w: 1.7, h: 0.28, fontFace: F, fontSize: 12, color: ACCENT_DK, bold: true, margin: 0 });
  tryLink(s);
  s.addText([
    { text: "L", options: { italic: true } }, { text: "LM", options: { subscript: true } },
    { text: "  =  − " },
    { text: "Σ", options: { fontSize: 30 } },
    { text: "t=1…T", options: { subscript: true } },
    { text: "  log p" }, { text: "θ", options: { subscript: true, italic: true } },
    { text: "(x" }, { text: "t", options: { subscript: true } },
    { text: " | x" }, { text: "<t", options: { subscript: true } }, { text: ")" },
  ], { x: 0.9, y: 3.5, w: 11.5, h: 0.8, fontFace: F, fontSize: 24, bold: true, color: INK, align: "center", margin: 0 });
  s.addText([
    { text: "low probability of the real next token  →  big penalty, accumulated over the sequence", options: { color: MUTED } },
  ], { x: 0.9, y: 4.6, w: 11.5, h: 0.4, fontFace: F, fontSize: 14.5, align: "center", margin: 0 });
  s.addText([
    { text: "The sequence supplies its own targets. ", options: { bold: true, color: ACCENT } },
    { text: "No annotator needed.", options: { color: INK } },
  ], { x: 0.9, y: 5.7, w: 11.5, h: 0.45, fontFace: F, fontSize: 16, align: "center", margin: 0 });
}

/* ------------------------------------------------ 06 · SFT */
{
  const s = slide("LECTURE 2 · LABELED DATA", "Supervised fine-tuning: the answer is the label", "In SFT the input is paired with a desired response; prompt positions are masked out of the loss. The whole worked response is the label — structure, not only the final number.");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.55, y: 1.8, w: 6.1, h: 4.6, rectRadius: 0.08, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
  s.addText([
    { text: "{ \"messages\": [", options: { breakLine: true } },
    { text: "  { \"role\": \"user\",", options: { breakLine: true } },
    { text: "    \"content\": \"Solve 3x + 5 = 20.\" },", options: { breakLine: true } },
    { text: "  { \"role\": \"assistant\",", options: { breakLine: true } },
    { text: "    \"content\": \"Subtract 5: 3x = 15.", options: { breakLine: true } },
    { text: "      Divide by 3: x = 5.", options: { breakLine: true } },
    { text: "      \\\\boxed{x = 5}\" }", options: { color: ACCENT_DK, bold: true, breakLine: true } },
    { text: "] }", options: {} },
  ], { x: 0.9, y: 2.85, w: 5.5, h: 2.7, fontFace: MONO, fontSize: 14, color: SLATE, margin: 0, lineSpacingMultiple: 1.45 });
  s.addText([
    { text: "L", options: { italic: true } }, { text: "SFT", options: { subscript: true } },
    { text: "  =  − " },
    { text: "Σ", options: { fontSize: 28 } },
    { text: "t ∈ A", options: { subscript: true } },
    { text: "  log p" }, { text: "θ", options: { subscript: true, italic: true } },
    { text: "(y" }, { text: "t", options: { subscript: true } },
    { text: " | x, y" }, { text: "<t", options: { subscript: true } }, { text: ")" },
  ], { x: 7.05, y: 2.4, w: 5.75, h: 0.75, fontFace: F, fontSize: 21, bold: true, color: INK, margin: 0 });
  s.addText("A = answer-token positions only", { x: 7.05, y: 3.3, w: 5.75, h: 0.32, fontFace: F, fontSize: 13.5, color: MUTED, margin: 0 });
  s.addText([
    { text: "Prompt masked. ", options: { bold: true, color: ACCENT } },
    { text: "The whole worked response is the label.", options: { color: INK } },
  ], { x: 7.05, y: 4.1, w: 5.75, h: 0.75, fontFace: F, fontSize: 15.5, margin: 0, lineSpacingMultiple: 1.2 });
}

/* ------------------------------------------------ 07 · records table */
{
  const s = slide("LECTURE 2 · RECORDS", "Five records, five signals", "Read each row: origin and modality, what supervision is attached, and what the record can train.");
  const hdr = (t) => ({ text: t, options: { bold: true, color: INK, border: [{ type: "none" }, { type: "none" }, { pt: 1, color: INK }, { type: "none" }] } });
  const c1 = (t) => ({ text: t, options: { bold: true, color: INK, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  const c2 = (t) => ({ text: t, options: { color: MUTED, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  const c3 = (t) => ({ text: t, options: { color: ACCENT_DK, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  s.addTable([
    [hdr("Record"), hdr("Supervision"), hdr("Possible use")],
    [c1("Armenian Wikipedia article"), c2("self-supervised next tokens"), c3("pretraining")],
    [c1("Common Voice clip + transcript"), c2("human-read transcript"), c3("speech recognition")],
    [c1("Prompt + two ranked answers"), c2("pairwise preference"), c3("reward modeling")],
    [c1("Teacher-generated solution"), c2("answer + trace + verifier"), c3("SFT · distillation")],
    [c1("Robot camera + state + actions"), c2("demonstrated actions"), c3("imitation · offline RL")],
  ], { x: 0.55, y: 1.85, w: 12.2, colW: [4.6, 4.2, 3.4], fontFace: F, fontSize: 14, valign: "middle", margin: 0.09, rowH: [0.46, 0.68, 0.68, 0.68, 0.68, 0.68], border: { type: "none" } });
}

/* ------------------------------------------------ 08 · WARC / WAT / WET */
{
  const s = slide("LECTURE 2 · ON THE WIRE", "One capture, three views", "Common Crawl stores the raw response (WARC), derived metadata (WAT), and extracted plaintext (WET). WET is convenient for modeling but already committed to an extractor — lost structure may require the WARC.");
  const spec = (x, tag, sub, lines, keeps) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.8, w: 3.95, h: 3.75, rectRadius: 0.08, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
    s.addText([{ text: tag, options: { bold: true, color: INK, fontSize: 16 } }, { text: "   " + sub, options: { color: FAINT, fontSize: 12.5 } }], { x: x + 0.28, y: 2.1, w: 3.4, h: 0.32, fontFace: F, margin: 0 });
    s.addText(lines.map((l, i) => ({ text: l.t, options: { color: l.c || SLATE, bold: !!l.b, breakLine: i < lines.length - 1 } })), { x: x + 0.28, y: 2.6, w: 3.45, h: 2.5, fontFace: MONO, fontSize: 11.5, margin: 0, lineSpacingMultiple: 1.3 });
    s.addText(keeps, { x: x + 0.28, y: 4.85, w: 3.4, h: 0.45, fontFace: F, fontSize: 12.5, bold: true, color: ACCENT_DK, margin: 0, lineSpacingMultiple: 1.1 });
  };
  spec(0.55, "WARC", "raw response", [
    { t: "HTTP/1.1 200 OK" },
    { t: "content-language: an" },
    { t: "content-type: text/html", c: FAINT },
    { t: "…" },
    { t: "<title>Escopete", c: FAINT },
  ], "keeps everything");
  spec(4.69, "WAT", "metadata", [
    { t: "{ \"Request-Message\": {" },
    { t: "    \"Method\": \"GET\"," },
    { t: "    \"Path\": \"/wiki/…" },
    { t: "  \"Headers\": {" },
    { t: "    \"Host\": \"an.wikipedia\"" },
  ], "keeps structure");
  spec(8.83, "WET", "extracted text", [
    { t: "Content-Type: text/plain", c: FAINT },
    { t: "" },
    { t: "Escopete - Biquipedia," },
    { t: "a enciclopedia libre" },
    { t: "…" },
  ], "keeps text only");
  s.addText([
    { text: "WET is convenient — ", options: { color: MUTED } },
    { text: "and already committed to an extractor.", options: { bold: true, color: INK } },
  ], { x: 0.55, y: 6.35, w: 12.2, h: 0.4, fontFace: F, fontSize: 15, align: "center", margin: 0 });
  srcLine(s, "Specimens: Common Crawl whirlwind tutorial · an.wikipedia.org/wiki/Escopete");
}

/* ------------------------------------------------ 09 · dataset / corpus / benchmark */
{
  const s = slide("LECTURE 2 · VOCABULARY", "Dataset, corpus, benchmark", "Dataset: an organized collection of records. Corpus: material assembled for training, often from many sources. Benchmark: data plus task protocol plus metric. Splits and lineage must stay explicit; a manifest records source, format, license, processing versions, and possible eval contamination.");
  const card = (x, title, body, accent) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.0, w: 3.95, h: 2.6, rectRadius: 0.08, fill: { color: accent ? TINT : "FFFFFF" }, line: { color: accent ? ACCENT : HAIR, width: 1 } });
    s.addText(title, { x: x + 0.3, y: 2.35, w: 3.35, h: 0.5, fontFace: F, fontSize: 19, bold: true, color: INK, margin: 0 });
    s.addText(body, { x: x + 0.3, y: 3.0, w: 3.35, h: 1.4, fontFace: F, fontSize: 14, color: MUTED, margin: 0, lineSpacingMultiple: 1.2 });
  };
  card(0.55, "Dataset", "an organized collection of records");
  card(4.69, "Corpus", "material assembled for training — often many sources");
  card(8.83, "Benchmark", "data + task protocol + metric", true);
  s.addText([
    { text: "Same records, different roles — ", options: { color: INK } },
    { text: "splits and lineage stay explicit.", options: { bold: true, color: ACCENT } },
  ], { x: 0.55, y: 5.3, w: 12.2, h: 0.45, fontFace: F, fontSize: 16, align: "center", margin: 0 });
}

/* ------------------------------------------------ 10 · global initiatives */
{
  const s = slide("LECTURE 2 · INFRASTRUCTURE", "Data collection is global infrastructure", "Open data does not appear automatically. Each initiative carries a different population — and different missing cases.");
  const hdr = (t) => ({ text: t, options: { bold: true, color: INK, border: [{ type: "none" }, { type: "none" }, { pt: 1, color: INK }, { type: "none" }] } });
  const c1 = (t) => ({ text: t, options: { bold: true, color: INK, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  const c2 = (t) => ({ text: t, options: { color: MUTED, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  s.addTable([
    [hdr("Initiative"), hdr("General lesson")],
    [c1("Common Crawl — web snapshots"), c2("scale still needs extraction, filtering, licensing, provenance")],
    [c1("Wikimedia dumps — versioned knowledge"), c2("clear structure, uneven language coverage")],
    [c1("Common Voice · OpenSLR — speech"), c2("audio needs transcripts, consent, validation")],
    [c1("BigScience ROOTS — 1.6 TB, 59 languages"), c2("participatory sourcing documents governance")],
    [c1("Masakhane — African NLP community"), c2("data archaeology and local expertise")],
    [c1("AI4Bharat — Indian-language corpus"), c2("national scale spans scripts, regions, tasks")],
  ], { x: 0.55, y: 1.8, w: 12.2, colW: [5.4, 6.8], fontFace: F, fontSize: 13.5, valign: "middle", margin: 0.09, rowH: [0.44, 0.63, 0.63, 0.63, 0.63, 0.63, 0.63], border: { type: "none" } });
}

/* ------------------------------------------------ 11 · labeling pipeline */
{
  const s = slide("LECTURE 2 · LABELS", "Labeling is a production system", "A defensible pipeline: rubric and boundary examples; representative sampling; qualified annotators who can abstain; overlap with disagreement measurement and adjudication; schema checks; immutable versions linking labels to instructions and audits.");
  tryLink(s);
  const steps = ["Rubric + boundary examples", "Representative sampling", "Qualified annotators · abstain", "Overlap + adjudication", "Schema + consistency checks", "Immutable versions"];
  const bw = 3.72, bh = 1.05, gx = 0.27, x0 = (W - 3 * bw - 2 * gx) / 2, y1 = 2.1, y2 = 3.75;
  steps.forEach((name, i) => {
    const row = i < 3 ? 0 : 1, k = i % 3;
    const x = x0 + k * (bw + gx), y = row === 0 ? y1 : y2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: bw, h: bh, rectRadius: 0.07, fill: { color: "FFFFFF" }, line: { color: HAIR, width: 1 } });
    s.addText(String(i + 1), { x: x + 0.2, y: y + bh / 2 - 0.16, w: 0.36, h: 0.36, fontFace: F, fontSize: 14, bold: true, color: ACCENT, margin: 0 });
    s.addText(name, { x: x + 0.68, y: y + 0.12, w: bw - 0.85, h: bh - 0.24, fontFace: F, fontSize: 13.5, bold: true, color: INK, valign: "middle", margin: 0, lineSpacingMultiple: 1.0 });
    if (k < 2) arrow(s, x + bw + 0.03, y + bh / 2, gx - 0.06);
  });
  // serpentine 3 -> 4 through the inter-row gap
  const cx3 = x0 + 2 * (bw + gx) + bw / 2, x4c = x0 + bw / 2, yGap = y1 + bh + 0.3;
  s.addShape(pres.shapes.LINE, { x: cx3, y: y1 + bh, w: 0, h: yGap - (y1 + bh), line: { color: ACCENT, width: 1.75 } });
  s.addShape(pres.shapes.LINE, { x: x4c, y: yGap, w: cx3 - x4c, h: 0, line: { color: ACCENT, width: 1.75 } });
  s.addShape(pres.shapes.LINE, { x: x4c, y: yGap, w: 0, h: y2 - yGap, line: { color: ACCENT, width: 1.75, endArrowType: "triangle" } });
  s.addText([
    { text: "Disagreement triggers review — ", options: { bold: true, color: ACCENT } },
    { text: "it is never silently converted into ground truth.", options: { color: INK } },
  ], { x: 0.55, y: 5.6, w: 12.2, h: 0.45, fontFace: F, fontSize: 15.5, align: "center", margin: 0 });
  s.addText("Platforms coordinate the work — they cannot fix an ambiguous rubric or a biased sample.", { x: 0.55, y: 6.2, w: 12.2, h: 0.4, fontFace: F, fontSize: 13.5, color: MUTED, align: "center", margin: 0 });
}

/* ------------------------------------------------ 12 · synthetic labeling */
{
  const s = slide("LECTURE 2 · SYNTHETIC DATA", "Generation is cheap — selection adds the signal", "OpenMathInstruct-2: seed from MATH and GSM8K, generate related questions, filter malformed and contaminated ones, sample 32 solutions each, keep what majority voting supports. Same pattern: classifier-proposed labels, teacher dialogues, critiques, simulators.");
  tryLink(s);
  const steps = ["Seed questions", "Generate", "Filter", "32 solutions", "Majority vote"];
  const bw = 2.14, gap = 0.22, x0 = (W - 5 * bw - 4 * gap) / 2, y = 2.15, bh = 1.3;
  steps.forEach((name, i) => {
    const x = x0 + i * (bw + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: bw, h: bh, rectRadius: 0.07, fill: { color: i === 4 ? TINT : "FFFFFF" }, line: { color: i === 4 ? ACCENT : HAIR, width: 1 } });
    s.addText(String(i + 1), { x: x + 0.18, y: y + 0.14, w: 0.4, h: 0.32, fontFace: F, fontSize: 14, bold: true, color: ACCENT, margin: 0 });
    s.addText(name, { x: x + 0.18, y: y + 0.52, w: bw - 0.36, h: 0.65, fontFace: F, fontSize: 14, bold: true, color: INK, margin: 0, lineSpacingMultiple: 1.0 });
    if (i < 4) arrow(s, x + bw + 0.01, y + bh / 2, gap - 0.02);
  });
  s.addText([
    { text: "Generation imports the generator's blind spots. ", options: { color: MUTED } },
    { text: "Selection — tests, checkers, experts, held-out real data — adds what generation cannot.", options: { bold: true, color: INK } },
  ], { x: 1.2, y: 4.3, w: 10.9, h: 0.9, fontFace: F, fontSize: 15.5, align: "center", margin: 0, lineSpacingMultiple: 1.2 });
  srcLine(s, "OpenMathInstruct-2 (arXiv:2410.01560)");
}

/* ------------------------------------------------ 13 · lifecycle signals */
{
  const s = slide("LECTURE 2 · TRAINING SIGNALS", "Post-training is an umbrella, not an algorithm", "A common weight-updating path: pretraining → continued pretraining → SFT → preference optimization → RL. Distillation and test-time compute branch from an RL-trained checkpoint. Recursive self-improvement is a deliberately uncertain future loop. No universal order — stages skip, repeat, combine.");
  const main = ["Pretraining", "Continued pretraining", "Supervised fine-tuning", "Preference optimization", "Reinforcement learning"];
  const bw = 2.28, gap = 0.16, x0 = (W - 5 * bw - 4 * gap) / 2, y = 1.95, bh = 1.15;
  main.forEach((name, i) => {
    const x = x0 + i * (bw + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: bw, h: bh, rectRadius: 0.07, fill: { color: "FFFFFF" }, line: { color: HAIR, width: 1 } });
    s.addText(name, { x: x + 0.16, y: y + 0.12, w: bw - 0.32, h: bh - 0.24, fontFace: F, fontSize: 13.5, bold: true, color: INK, valign: "middle", margin: 0, lineSpacingMultiple: 1.0 });
    if (i < 4) arrow(s, x + bw + 0.01, y + bh / 2, gap - 0.02);
  });
  const rx = x0 + 4 * (bw + gap) + bw / 2;
  const offY = y + bh + 0.55;
  s.addShape(pres.shapes.LINE, { x: rx, y: y + bh, w: 0, h: 1.9, line: { color: ACCENT, width: 1.25 } });
  s.addText("branches", { x: rx + 0.1, y: y + bh + 0.12, w: 1.6, h: 0.26, fontFace: F, fontSize: 11.5, color: FAINT, margin: 0 });
  ["Distillation", "Test-time compute"].forEach((name, i) => {
    const by = offY + i * 1.0;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx - 1.3, y: by, w: 2.6, h: 0.85, rectRadius: 0.07, fill: { color: TINT }, line: { color: ACCENT, width: 1 } });
    s.addText(name, { x: rx - 1.15, y: by, w: 2.3, h: 0.85, fontFace: F, fontSize: 13.5, bold: true, color: ACCENT_DK, valign: "middle", align: "center", margin: 0 });
  });
  const fx = x0 + 2 * (bw + gap) + bw / 2 - 1.7;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: fx, y: offY + 0.35, w: 3.4, h: 0.85, rectRadius: 0.07, fill: { color: "FFFFFF" }, line: { color: FAINT, width: 1, dashType: "dash" } });
  s.addText([
    { text: "Recursive self-improvement", options: { bold: true, color: SLATE, breakLine: true } },
    { text: "uncertain future", options: { color: FAINT, fontSize: 11.5 } },
  ], { x: fx + 0.2, y: offY + 0.35, w: 3.0, h: 0.85, fontFace: F, fontSize: 13, valign: "middle", margin: 0 });
  s.addText([
    { text: "Weights change in the main line. ", options: { bold: true, color: INK } },
    { text: "Test-time compute improves answers around a fixed checkpoint.", options: { color: MUTED } },
  ], { x: 0.55, y: 6.35, w: 12.2, h: 0.45, fontFace: F, fontSize: 14.5, align: "center", margin: 0 });
}

/* ------------------------------------------------ 14 · benchmark formula + three layers */
{
  const s = slide("LECTURE 2 · BENCHMARKS", "A score is a capability claim with boundaries", "The result belongs to a complete system. Mix three layers rather than searching for one leaderboard: classical static tests, current public system tests, and private product evaluation.");
  tryLink(s);
  s.addText("score  =  f (", { x: 0.75, y: 1.72, w: 1.65, h: 0.42, fontFace: MONO, fontSize: 17, bold: true, color: INK, margin: 0, valign: "middle" });
  const chips = [["checkpoint", 1.5], ["prompt", 1.05], ["tools", 0.85], ["sampling", 1.25], ["budget", 1.0], ["grader", 1.0], ["data version", 1.7]];
  let cx = 2.45;
  chips.forEach(([t, w]) => { chip(s, t, cx, 1.76, w); cx += w + 0.12; });
  s.addText(")", { x: cx, y: 1.72, w: 0.4, h: 0.42, fontFace: MONO, fontSize: 17, bold: true, color: INK, margin: 0, valign: "middle" });
  const lane = (x, head, sub, items) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.55, w: 3.95, h: 3.55, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: HAIR, width: 1 } });
    s.addText(head, { x: x + 0.28, y: 2.8, w: 3.4, h: 0.35, fontFace: F, fontSize: 15.5, bold: true, color: INK, margin: 0 });
    s.addText(sub, { x: x + 0.28, y: 3.18, w: 3.4, h: 0.55, fontFace: F, fontSize: 11.5, color: FAINT, margin: 0, lineSpacingMultiple: 1.1 });
    s.addText(items.map((t, i) => ({ text: t, options: { bullet: { code: "2013", indent: 13 }, color: ACCENT_DK, bold: true, breakLine: i < items.length - 1 } })), { x: x + 0.33, y: 3.85, w: 3.4, h: 2.1, fontFace: F, fontSize: 13.5, paraSpaceAfter: 7, margin: 0 });
  };
  lane(0.55, "Classical static tests", "cheap to rerun — easy to saturate or contaminate", ["MMLU", "GSM8K · MATH", "HumanEval"]);
  lane(4.69, "Public system tests", "the score belongs to model + harness + tools + budget", ["GPQA Diamond · LiveBench", "SWE-bench · Terminal-Bench", "BFCL (function calling)"]);
  lane(8.83, "Private product evaluation", "held-out tasks from real usage", ["CursorBench 3.2", "online experiments", "regression tracking"]);
  s.addText("Record data version, harness, prompt, tools, sampling, budget — compare only under compatible protocols.", { x: 0.55, y: 6.4, w: 12.2, h: 0.4, fontFace: F, fontSize: 13.5, color: MUTED, align: "center", margin: 0 });
}

/* ------------------------------------------------ 15 · can / cannot */
{
  const s = slide("LECTURE 2 · CAPABILITY BOUNDARIES", "What models can and cannot do today", "Can: useful text and code, structured math and science, tool calls, repository edits, some multi-step tasks — much stronger with retrieval, tests, calculators, compilers, verifiers. Cannot: long-horizon state tracking, recovery from early mistakes, calibrated uncertainty, novelty outside familiar distributions, tasks whose success is expensive to check.");
  const col = (x, head, items, accent) => {
    s.addText(head, { x, y: 1.85, w: 5.9, h: 0.4, fontFace: F, fontSize: 17, bold: true, color: accent ? ACCENT : SLATE, margin: 0 });
    const bu = () => ({ code: "2013", indent: 12 });
    s.addText(items.map((t, i) => ({ text: t, options: { bullet: bu(), breakLine: i < items.length - 1 } })), { x: x + 0.05, y: 2.45, w: 5.85, h: 4.0, fontFace: F, fontSize: 15, color: accent ? INK : MUTED, paraSpaceAfter: 12, margin: 0, lineSpacingMultiple: 1.1, valign: "top" });
  };
  col(0.55, "Strong today", [
    "useful text and code",
    "structured mathematics and science",
    "tool calls · repository edits",
    "some multi-step computer tasks",
  ], true);
  col(6.85, "Still uneven", [
    "long-horizon state tracking",
    "recovering from an early mistake",
    "calibrated uncertainty",
    "novel problems, far distributions",
    "success that is expensive to check",
  ], false);
  s.addText("A high score on closed questions ≠ open-ended discovery.", { x: 0.55, y: 6.5, w: 12.2, h: 0.4, fontFace: F, fontSize: 15, bold: true, color: ACCENT, align: "center", margin: 0 });
}

/* ------------------------------------------------ 16 · distillation */
{
  const s = slide("LECTURE 2 · DISTILLATION", "One model's behavior becomes another's data", "Teacher supplies responses, traces, trajectories, or token distributions. DeepSeek-R1: 800k curated samples, SFT onto smaller Qwen and Llama checkpoints. Qwen3: off-policy teacher responses, then on-policy alignment to the teacher's token probabilities. Neither copies weights.");
  const flow = [["Teacher", "large model"], ["Responses · traces · distributions", "the new data"], ["Select + verify", "tests · ranking"], ["Student", "smaller model"]];
  const bw = 2.62, gap = 0.32, x0 = (W - 4 * bw - 3 * gap) / 2, y = 1.95, bh = 1.35;
  flow.forEach(([name, sub], i) => {
    const x = x0 + i * (bw + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: bw, h: bh, rectRadius: 0.07, fill: { color: i === 3 ? TINT : "FFFFFF" }, line: { color: i === 3 ? ACCENT : HAIR, width: 1 } });
    s.addText(name, { x: x + 0.15, y: y + 0.22, w: bw - 0.3, h: 0.55, fontFace: F, fontSize: 15, bold: true, color: INK, align: "center", margin: 0, lineSpacingMultiple: 1.0 });
    s.addText(sub, { x: x + 0.15, y: y + 0.82, w: bw - 0.3, h: 0.4, fontFace: F, fontSize: 11.5, color: MUTED, align: "center", margin: 0 });
    if (i < 3) arrow(s, x + bw + 0.02, y + bh / 2, gap - 0.04);
  });
  s.addText([
    { text: "DeepSeek-R1 — ", options: { bold: true, color: INK } },
    { text: "800,000 curated samples → SFT", options: { color: MUTED } },
  ], { x: 1.3, y: 3.95, w: 5.2, h: 0.75, fontFace: F, fontSize: 14.5, margin: 0, lineSpacingMultiple: 1.15 });
  s.addText([
    { text: "Qwen3 — ", options: { bold: true, color: INK } },
    { text: "off-policy teacher responses, then on-policy token alignment", options: { color: MUTED } },
  ], { x: 7.0, y: 3.95, w: 5.3, h: 0.75, fontFace: F, fontSize: 14.5, margin: 0, lineSpacingMultiple: 1.15 });
  s.addText([
    { text: "A new training signal from behavior — ", options: { bold: true, color: ACCENT } },
    { text: "never a copy of the weights.", options: { color: INK } },
  ], { x: 0.9, y: 5.3, w: 11.5, h: 0.45, fontFace: F, fontSize: 16, align: "center", margin: 0 });
  srcLine(s, "DeepSeek-R1 (arXiv:2501.12948) · Qwen3 (arXiv:2505.09388)");
}

/* ------------------------------------------------ 17 · allegations vs evidence */
{
  const s = slide("LECTURE 2 · DISTILLATION", "Allegation and evidence are different claims", "Anthropic's Feb 2026 disclosure attributes coordinated extraction campaigns to three labs — high-confidence traffic attribution, but no independent access to training records. The Mar 2026 leaked flag documents an anti-distillation design, not its deployment or effectiveness.");
  s.addText("23 Feb 2026 · company attribution", { x: 0.55, y: 1.8, w: 6.0, h: 0.3, fontFace: F, fontSize: 12.5, bold: true, color: ACCENT, margin: 0 });
  s.addText("“Three Chinese labs extracted Claude capabilities at scale.”", { x: 0.55, y: 2.15, w: 6.0, h: 0.8, fontFace: F, fontSize: 16, bold: true, color: INK, margin: 0, lineSpacingMultiple: 1.1 });
  s.addText([
    { text: ">16M", options: { fontSize: 26, bold: true, color: ACCENT, breakLine: true } },
    { text: "Claude exchanges · ~24,000 accounts", options: { fontSize: 12.5, color: MUTED } },
  ], { x: 0.55, y: 3.2, w: 6.0, h: 0.85, fontFace: F, margin: 0 });
  const lab = (x, name, v) => {
    s.addText([
      { text: v, options: { fontSize: 19, bold: true, color: INK, breakLine: true } },
      { text: name, options: { fontSize: 12.5, color: MUTED } },
    ], { x, y: 4.25, w: 1.95, h: 0.95, fontFace: F, margin: 0, lineSpacingMultiple: 1.15 });
  };
  lab(0.55, "DeepSeek", ">150k");
  lab(2.6, "Moonshot", ">3.4M");
  lab(4.65, "MiniMax", ">13M");
  s.addText("attribution based on traffic and account evidence", { x: 0.55, y: 5.5, w: 6.0, h: 0.3, fontFace: F, fontSize: 12, italic: true, color: FAINT, margin: 0 });
  s.addText("31 Mar 2026 · implementation clue", { x: 7.05, y: 1.8, w: 5.75, h: 0.3, fontFace: F, fontSize: 12.5, bold: true, color: ACCENT, margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.05, y: 2.15, w: 5.75, h: 1.15, rectRadius: 0.08, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
  s.addText([
    { text: "ANTI_DISTILLATION_CC", options: { bold: true, color: INK, breakLine: true } },
    { text: "anti_distillation: [\"fake_tools\"]", options: { color: ACCENT_DK } },
  ], { x: 7.35, y: 2.35, w: 5.2, h: 0.8, fontFace: MONO, fontSize: 13.5, margin: 0, lineSpacingMultiple: 1.3 });
  s.addText("A leaked Claude Code client flag asked the server for decoy tool definitions — evidence of an anti-distillation design.", { x: 7.05, y: 3.55, w: 5.75, h: 0.95, fontFace: F, fontSize: 14, color: MUTED, margin: 0, lineSpacingMultiple: 1.2 });
  s.addText("documents the design — not deployment rate or effectiveness", { x: 7.05, y: 4.7, w: 5.75, h: 0.3, fontFace: F, fontSize: 12, italic: true, color: FAINT, margin: 0 });
  s.addShape(pres.shapes.LINE, { x: 0.55, y: 6.1, w: 12.2, h: 0, line: { color: HAIR, width: 0.75 } });
  s.addText("Attribution is a claim about behavior at scale — the training records were never independently reproduced.", { x: 0.55, y: 6.3, w: 12.2, h: 0.5, fontFace: F, fontSize: 15, bold: true, color: INK, align: "center", margin: 0 });
  srcLine(s, "Anthropic (23 Feb 2026) · Axios + independent inspection (31 Mar 2026)");
}

/* ------------------------------------------------ 18 · not always an LLM */
{
  const s = slide("LECTURE 2 · BASELINES", "An LLM is not always the right model", "Use the smallest system whose inductive bias, objective, and constraints match the problem. On 45 tabular datasets, tree-based models still outperformed deep learning (Grinsztajn et al., 2022).");
  const hdr = (t) => ({ text: t, options: { bold: true, color: INK, border: [{ type: "none" }, { type: "none" }, { pt: 1, color: INK }, { type: "none" }] } });
  const c1 = (t) => ({ text: t, options: { bold: true, color: INK, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  const c2 = (t) => ({ text: t, options: { color: ACCENT_DK, bold: true, border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: HAIR }, { type: "none" }] } });
  s.addTable([
    [hdr("Task"), hdr("Start with")],
    [c1("Medium-sized tabular prediction"), c2("gradient-boosted trees · forests")],
    [c1("Fixed visual or acoustic detection"), c2("compact CNN or speech model")],
    [c1("Forecasting · sensor anomalies"), c2("statistical and state-space models")],
    [c1("Chess · exact combinatorial search"), c2("engine · solver · dynamic program")],
    [c1("High-frequency robot control"), c2("control policy + classical control")],
    [c1("Open-ended explanation · orchestration"), c2("an LLM + tools + retrieval")],
  ], { x: 0.55, y: 1.8, w: 12.2, colW: [5.6, 6.6], fontFace: F, fontSize: 14, valign: "middle", margin: 0.09, rowH: [0.46, 0.63, 0.63, 0.63, 0.63, 0.63, 0.63], border: { type: "none" } });
  srcLine(s, "Grinsztajn et al., 2022 — trees outperform deep learning on 45 tabular datasets");
}

/* ------------------------------------------------ 19 · working time */
{
  const s = slide("LECTURE 2 · BASELINES", "Working time belongs in the benchmark", "Accuracy alone can select a model that is impossible to deploy. One measured result: tabular foundation models distilled into gradient-boosted trees (Tanna et al., 2026) — plot the quality–latency frontier and select from it.");
  const stat = (x, big, lab) => {
    s.addText([
      { text: big, options: { fontSize: 34, bold: true, color: ACCENT, breakLine: true } },
      { text: lab, options: { fontSize: 12.5, color: MUTED } },
    ], { x, y: 2.1, w: 2.85, h: 1.9, fontFace: F, margin: 0, lineSpacingMultiple: 1.1, valign: "top" });
  };
  stat(0.75, "0.882", "macro-mean AUC — student XGBoost");
  stat(3.75, "96.5%", "of the teacher's AUC kept");
  stat(6.75, "1.9 ms", "per example, on CPU");
  stat(9.75, "38–860×", "speedup across pairs");
  s.addText([
    { text: "Plot the quality–latency frontier ", options: { bold: true, color: ACCENT } },
    { text: "under one fixed protocol — never mix accuracy from one experiment with speed from another.", options: { color: INK } },
  ], { x: 0.75, y: 4.75, w: 11.8, h: 0.85, fontFace: F, fontSize: 16, align: "center", margin: 0, lineSpacingMultiple: 1.2 });
  srcLine(s, "Tanna et al., 2026 — TabICLv2 → XGBoost distillation");
}

/* ------------------------------------------------ 20 · extreme uses */
{
  const s = slide("LECTURE 2 · REPRESENTATION", "Serialization gives language a handle", "Chess games serialize to PGN — a language-model objective can learn from action sequences. Yet frontier LLMs still struggle to beat a random legal-move policy; engines keep explicit moves, evaluation, and search. Molecules serialize to SMILES — YerevaNN's Chemlactica trained on 110M molecules, combined with a genetic algorithm and property oracles.");
  const card = (x, head, big, sub, tail) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.9, w: 5.95, h: 4.1, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: HAIR, width: 1 } });
    s.addText(head, { x: x + 0.32, y: 2.2, w: 5.3, h: 0.42, fontFace: F, fontSize: 17, bold: true, color: INK, margin: 0 });
    s.addText(big, { x: x + 0.32, y: 2.75, w: 5.3, h: 0.9, fontFace: F, fontSize: 30, bold: true, color: ACCENT, margin: 0, lineSpacingMultiple: 1.0 });
    s.addText(sub, { x: x + 0.32, y: 3.8, w: 5.3, h: 0.7, fontFace: F, fontSize: 13.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.15 });
    s.addText(tail, { x: x + 0.32, y: 4.85, w: 5.3, h: 0.95, fontFace: F, fontSize: 13.5, color: INK, margin: 0, lineSpacingMultiple: 1.2 });
  };
  card(0.55, "Chess as text", "PGN", "states and moves become token sequences (ChessGPT)", "LLMs still lose to engines — a hybrid lets the LLM explain while the engine validates and selects moves.");
  card(6.85, "Molecules as text", "110M", "molecules → 40B tokens with computed properties (YerevaNN)", "LLM + genetic algorithm + property oracles: language modeling is one component of an optimization loop.");
  s.addText([
    { text: "The objective learns the representation — ", options: { color: INK } },
    { text: "search and oracles do the rest.", options: { bold: true, color: ACCENT } },
  ], { x: 0.55, y: 6.4, w: 12.2, h: 0.4, fontFace: F, fontSize: 15, align: "center", margin: 0 });
}

/* ------------------------------------------------ 21 · physical world */
{
  const s = slide("LECTURE 2 · PHYSICAL WORLD", "A trajectory, not a document", "A physical-world record is a synchronized sequence of observations, actions, and outcomes. Open X-Embodiment: 1M+ real-robot trajectories across 22 embodiments — standardization makes cross-robot transfer possible. Internet video shows appearances; it hides motor commands, forces, and consequences.");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.9, y: 2.05, w: 11.5, h: 0.9, rectRadius: 0.08, fill: { color: TINT }, line: { type: "none" } });
  s.addText([
    { text: "τ  =  ( o" }, { text: "1", options: { subscript: true } },
    { text: ", a" }, { text: "1", options: { subscript: true } },
    { text: ", o" }, { text: "2", options: { subscript: true } },
    { text: ", a" }, { text: "2", options: { subscript: true } },
    { text: ", …, o" }, { text: "T", options: { subscript: true, italic: true } },
    { text: ", a" }, { text: "T", options: { subscript: true, italic: true } },
    { text: ", r" }, { text: "T", options: { subscript: true, italic: true } }, { text: " )" },
  ], { x: 0.9, y: 2.05, w: 11.5, h: 0.9, fontFace: F, fontSize: 21, bold: true, color: ACCENT_DK, align: "center", valign: "middle", margin: 0 });
  s.addText("observation → action → … → outcome        camera · depth · LiDAR · pose · joints", { x: 0.9, y: 3.15, w: 11.5, h: 0.35, fontFace: F, fontSize: 13, color: MUTED, align: "center", margin: 0 });
  const stat = (x, big, lab) => {
    s.addText([
      { text: big, options: { fontSize: 32, bold: true, color: ACCENT, breakLine: true } },
      { text: lab, options: { fontSize: 12.5, color: MUTED } },
    ], { x, y: 3.95, w: 5.5, h: 1.6, fontFace: F, margin: 0, lineSpacingMultiple: 1.1 });
  };
  stat(1.3, "1M+", "real-robot trajectories — Open X-Embodiment");
  stat(7.0, "22", "robot embodiments, standardized across institutions");
  s.addText([
    { text: "Video shows appearances. ", options: { color: INK } },
    { text: "Safe control needs commands, forces, and consequences.", options: { bold: true, color: INK } },
  ], { x: 0.55, y: 6.15, w: 12.2, h: 0.45, fontFace: F, fontSize: 15, align: "center", margin: 0 });
  srcLine(s, "Open X-Embodiment (arXiv:2310.08864)");
}

/* ------------------------------------------------ 22 · takeaways */
{
  const s = slide("LECTURE 2 · CLOSING", "What to remember", "Eight takeaways; next session moves into corpus acquisition, licensing, and provenance.");
  const items = [
    "Coordinates, not categories",
    "Unlabeled text = self-supervision",
    "A corpus is decisions, not a download",
    "Six signals, different objectives",
    "A score claims a protocol, not intelligence",
    "Selection beats generation",
    "Classical ML still wins structured tasks",
    "Serialization + oracles → science loops",
  ];
  items.forEach((t, i) => {
    const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4;
    const x = 0.55 + col * 6.4, y = 1.95 + row * 1.18;
    s.addText(String(i + 1).padStart(2, "0"), { x, y, w: 0.65, h: 0.45, fontFace: F, fontSize: 18, bold: true, color: ACCENT, margin: 0 });
    s.addText(t, { x: x + 0.75, y: y + 0.02, w: 5.5, h: 0.5, fontFace: F, fontSize: 16, color: INK, margin: 0 });
  });
  s.addText("NEXT — LECTURE 3 · CORPUS ACQUISITION, LICENSING, AND PROVENANCE", { x: 0.55, y: 6.6, w: 11, h: 0.35, fontFace: F, fontSize: 12.5, bold: true, color: ACCENT, charSpacing: 2.5, margin: 0 });
}

pres.writeFile({ fileName: "/home/aayrapetyan/data4ai/presentations/lecture-2-data-training-signals-capability-boundaries.pptx" }).then(() => console.log("written"));

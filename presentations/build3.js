/* Lecture 3 — Corpus design, acquisition, and provenance.
 * Minimal visual-support deck. Full explanations live in speaker notes.
 */
const pptxgen = require("pptxgenjs");

const INK = "111827", MUTED = "6B7280", FAINT = "9CA3AF";
const ACCENT = "7253ED", ACCENT_DK = "5B3FD4", TINT = "F2EFFE";
const HAIR = "E5E7EB", CODE_BG = "F6F7F9", SLATE = "334155", TEAL = "087F6D";
const F = "Segoe UI", MONO = "Consolas";
const W = 13.33, H = 7.5, M = 0.5;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "Data for AI";
pres.title = "Lecture 3 — Corpus design, acquisition, and provenance";
pres.subject = "Data for AI course";

let pageNo = 0;
function slide(kicker, title, notes) {
  const s = pres.addSlide();
  s.background = { color: "FFFFFF" };
  pageNo += 1;
  if (kicker) s.addText(kicker, { x: M, y: 0.38, w: 9.4, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 3, margin: 0 });
  if (title) s.addText(title, { x: M, y: 0.68, w: W - 2 * M, h: 0.62, fontFace: F, fontSize: 30, bold: true, color: INK, margin: 0, valign: "top" });
  if (pageNo > 1) s.addText(String(pageNo).padStart(2, "0"), { x: W - 1, y: 7.06, w: 0.5, h: 0.3, fontFace: F, fontSize: 12, color: FAINT, align: "right", margin: 0 });
  s.addNotes(notes || "");
  return s;
}
function srcLine(s, text, y = 7.06) {
  s.addText(text, { x: M, y, w: 10.8, h: 0.3, fontFace: F, fontSize: 12, color: FAINT, margin: 0 });
}
function chip(s, text, x, y, w, opts = {}) {
  s.addText(text, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.05, x, y, w, h: opts.h || 0.36, fill: { color: opts.fill || TINT }, line: opts.line || { type: "none" }, fontFace: F, fontSize: opts.fs || 12, bold: true, color: opts.color || ACCENT_DK, align: "center", valign: "middle", margin: 0, charSpacing: opts.charSpacing || 0.8 });
}
function arrow(s, x, y, w, color = ACCENT) {
  s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color, width: 1.7, endArrowType: "triangle" } });
}
function vArrow(s, x, y, h, color = ACCENT) {
  s.addShape(pres.shapes.LINE, { x, y, w: 0, h, line: { color, width: 1.7, endArrowType: "triangle" } });
}
function box(s, x, y, w, h, title, body, opts = {}) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.07, fill: { color: opts.fill || "FFFFFF" }, line: { color: opts.line || HAIR, width: opts.lineW || 1, dashType: opts.dashType } });
  s.addText(title, { x: x + 0.22, y: y + (opts.titleY ?? 0.19), w: w - 0.44, h: opts.titleH || 0.42, fontFace: F, fontSize: opts.titleFs || 16, bold: true, color: opts.titleColor || INK, align: opts.align || "left", margin: 0, valign: "middle" });
  if (body) s.addText(body, { x: x + 0.22, y: y + (opts.bodyY || 0.72), w: w - 0.44, h: h - (opts.bodyY || 0.72) - 0.18, fontFace: F, fontSize: opts.bodyFs || 12.5, color: opts.bodyColor || MUTED, align: opts.align || "left", margin: 0, valign: "top", lineSpacingMultiple: 1.1 });
}
function stat(s, x, y, w, value, label, opts = {}) {
  s.addText(value, { x, y, w, h: 0.6, fontFace: F, fontSize: opts.fs || 31, bold: true, color: opts.color || ACCENT, align: opts.align || "left", margin: 0 });
  s.addText(label, { x, y: y + 0.67, w, h: opts.labelH || 0.62, fontFace: F, fontSize: opts.labelFs || 12.5, color: opts.labelColor || MUTED, align: opts.align || "left", margin: 0, lineSpacingMultiple: 1.1 });
}
function tableCell(text, kind = "body") {
  const isHead = kind === "head";
  return { text, options: { bold: isHead || kind === "strong", color: kind === "accent" ? ACCENT_DK : (isHead || kind === "strong" ? INK : MUTED), border: [{ type: "none" }, { type: "none" }, { pt: isHead ? 1 : 0.75, color: isHead ? INK : HAIR }, { type: "none" }] } };
}
function exampleCards(title, notes, cards, _takeaway, source) {
  const s = slide("LECTURE 3 · EXAMPLE", title, notes);
  const count = cards.length;
  const gap = count === 4 ? 0.22 : 0.3;
  const usable = 12.0 - gap * (count - 1);
  const width = usable / count;
  cards.forEach(([label, heading, body, accent], i) => {
    box(s, 0.65 + i * (width + gap), 1.72, width, count === 4 ? 3.45 : 3.7, heading, body, {
      fill: accent ? TINT : "FFFFFF", line: accent ? ACCENT : HAIR,
      titleFs: count === 4 ? 17 : 18, titleY: 0.8, titleH: 0.95,
      bodyFs: count === 4 ? 13 : 14.5, bodyY: 2.05, align: "center",
    });
    s.addText(label, { x: 0.83 + i * (width + gap), y: 1.96, w: width - 0.36, h: 0.3, fontFace: F, fontSize: 11.5, bold: true, color: ACCENT, charSpacing: 1.5, align: "center", margin: 0 });
  });
  if (source) srcLine(s, source);
  return s;
}
function exampleList(title, notes, rows, _takeaway, source) {
  const s = slide("LECTURE 3 · EXAMPLE", title, notes);
  const cols = rows.length > 3 ? 2 : 1;
  rows.forEach(([label, detail], i) => {
    const col = cols === 2 ? i % 2 : 0;
    const row = cols === 2 ? Math.floor(i / 2) : i;
    const x = 0.7 + col * 6.1, y = 1.65 + row * (rows.length > 4 ? 1.1 : 1.35);
    s.addText(label, { x, y, w: 1.55, h: 0.32, fontFace: F, fontSize: 11.5, bold: true, color: ACCENT, charSpacing: 1.2, margin: 0 });
    s.addText(detail, { x: x + 1.65, y: y - 0.02, w: 4.2, h: 0.48, fontFace: F, fontSize: 15.5, bold: true, color: INK, margin: 0 });
    s.addShape(pres.shapes.LINE, { x, y: y + 0.72, w: 5.8, h: 0, line: { color: HAIR, width: 0.75 } });
  });
  if (source) srcLine(s, source);
  return s;
}
function codeExample(title, notes, code, labels, _takeaway, source) {
  const s = slide("LECTURE 3 · EXAMPLE", title, notes);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.65, y: 1.55, w: 7.4, h: 4.95, rectRadius: 0.07, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
  s.addText(code, { x: 0.95, y: 1.85, w: 6.8, h: 4.35, fontFace: MONO, fontSize: 13.5, color: SLATE, margin: 0, breakLine: false, lineSpacingMultiple: 1.17 });
  s.addText("PRESERVE", { x: 8.55, y: 1.72, w: 3.8, h: 0.32, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 1.8, margin: 0 });
  labels.forEach((label, i) => {
    s.addText(label, { x: 8.55, y: 2.23 + i * 0.62, w: 3.8, h: 0.38, fontFace: F, fontSize: 14.5, color: INK, margin: 0 });
    s.addShape(pres.shapes.LINE, { x: 8.55, y: 2.7 + i * 0.62, w: 3.8, h: 0, line: { color: HAIR, width: 0.75 } });
  });
  if (source) srcLine(s, source);
  return s;
}

/* 01 */
{
  const s = slide(null, null, "Lecture 3 of 16. Corpus acquisition is both statistical design and data engineering. The central question is not merely which files were downloaded, but what population was sought and which exact objects were obtained.");
  s.addText("DATA FOR AI · LECTURE 3 OF 16", { x: 0.9, y: 1.52, w: 9, h: 0.35, fontFace: F, fontSize: 13, bold: true, color: ACCENT, charSpacing: 3, margin: 0 });
  s.addText([
    { text: "Corpus design, acquisition, ", options: { color: INK } },
    { text: "and provenance", options: { color: ACCENT } },
  ], { x: 0.9, y: 2.02, w: 11.6, h: 1.9, fontFace: F, fontSize: 50, bold: true, margin: 0, lineSpacingMultiple: 1.05 });
}

/* 02 */
{
  const s = slide("LECTURE 3 · OBJECTIVES", "What you should be able to do", "The lecture moves from corpus specification to acquisition engineering, then to coverage measurement and provenance. The practical exercise asks students to execute somebody else's specification so hidden assumptions become visible.");
  const items = [
    "Name the material the model needs", "Define sources and stop rules",
    "Separate collect, audit, train", "Save reproducible snapshots",
    "Track records and exact bytes", "Test failures and restarts",
    "Estimate yield and coverage", "Trace descendants and withdrawals",
  ];
  items.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.55 + col * 6.4, y = 1.72 + row * 1.25;
    s.addText(String(i + 1).padStart(2, "0"), { x, y, w: 0.75, h: 0.5, fontFace: F, fontSize: 22, bold: true, color: ACCENT, margin: 0 });
    s.addText(t, { x: x + 0.82, y: y + 0.02, w: 5.4, h: 0.55, fontFace: F, fontSize: 16.5, color: INK, margin: 0 });
    if (row < 3) s.addShape(pres.shapes.LINE, { x: x + 0.82, y: y + 0.92, w: 5.4, h: 0, line: { color: HAIR, width: 0.75 } });
  });
}

/* 03 */
{
  const s = slide("LECTURE 3 · THE OUTPUT", "Acquisition has two jobs", "Statistical design asks what population should be represented. Data engineering asks which exact objects were obtained, what failed, and how the result can be reconstructed. A versioned inventory joins the two claims.");
  box(s, 0.75, 2.0, 4.45, 2.65, "Statistical design", "What population should be covered?\n\nlanguages · domains · registers · time", { fill: "FFFFFF", line: HAIR, titleFs: 20, bodyFs: 15 });
  s.addText("+", { x: 5.47, y: 2.86, w: 0.55, h: 0.7, fontFace: F, fontSize: 34, bold: true, color: ACCENT, align: "center", margin: 0 });
  box(s, 6.25, 2.0, 4.45, 2.65, "Data engineering", "Which exact objects were obtained?\n\nversions · bytes · failures · receipts", { fill: "FFFFFF", line: HAIR, titleFs: 20, bodyFs: 15 });
  arrow(s, 10.97, 3.32, 0.75);
  box(s, 11.83, 2.48, 1.0, 1.7, "Corpus", "record", { fill: TINT, line: ACCENT, titleFs: 13, bodyFs: 12, align: "center", bodyY: 0.75 });
}

exampleCards("Example: strengthen technical Arabic and Swahili", "The running example begins with a multilingual base model that is fluent in general Arabic and Swahili but weak at technical explanations. The acquisition objective adds technical exposure while preserving whether material is native, translated, or generated.", [
  ["STARTING MODEL", "Fluent general language", "English strong\nArabic + Swahili news fluent"],
  ["CAPABILITY GAP", "Weak technical explanation", "mathematics · science\nArabic + Swahili", true],
  ["ACQUISITION OBJECTIVE", "Add technical exposure", "preserve native text\nmark translated + generated"],
], "Source portfolio: natural web + news · educational + scientific · translated + generated STEM");

/* Teach each inventory term before the overview flow. */
{
  const s = slide("LECTURE 3 · SPECIFICATION", "First define the material you want", "The target population is the conceptual material we want the model to encounter, not a list of files already on disk. In the running example, the gap is Arabic and Swahili technical explanation in mathematics and science. The specification calls for substantial native writing and separate origin labels for translated and generated material.");
  box(s, 0.75, 1.65, 5.75, 3.25, "Target population", "The kinds of records the model should encounter\n\nA design goal before selecting websites or files", { titleFs: 22, bodyFs: 16, bodyY: 1.06 });
  box(s, 6.8, 1.65, 5.75, 3.25, "Arabic + Swahili technical explanations", "Mathematics and science\nSubstantial native writing\nTranslated and generated origins marked", { fill: TINT, line: ACCENT, titleFs: 20, titleH: 0.75, bodyFs: 16, bodyY: 1.15 });
  s.addText("NOT THE TARGET POPULATION", { x: 0.85, y: 5.45, w: 2.55, h: 0.32, fontFace: F, fontSize: 11.5, bold: true, color: ACCENT, charSpacing: 1.4, margin: 0 });
  s.addText("Everything downloadable     ·     Any page labeled science", { x: 3.35, y: 5.37, w: 8.95, h: 0.47, fontFace: F, fontSize: 17, color: SLATE, margin: 0 });
}
{
  const s = slide("LECTURE 3 · SPECIFICATION", "Then define where you can actually look", "The acquisition frame is the operational collection from which candidates can actually be selected. It must be specified precisely enough to revisit: a named repository revision, a dated web-archive query, or an approved set of domains and sitemaps. Those sources may still miss uncrawled pages, books outside the release, or natively authored technical writing.");
  box(s, 0.75, 1.65, 5.75, 3.25, "Acquisition frame", "A reachable, specified collection of possible records\n\nName its release, query, date, or source list", { titleFs: 22, bodyFs: 16, bodyY: 1.06 });
  box(s, 6.8, 1.65, 5.75, 3.25, "Three bounded source lists", "Fixed educational repository revision\nDated web-archive query\nApproved university sitemaps", { fill: TINT, line: ACCENT, titleFs: 20, bodyFs: 16, bodyY: 1.1 });
  s.addText("POSSIBLE GAPS", { x: 0.85, y: 5.45, w: 2.55, h: 0.32, fontFace: F, fontSize: 11.5, bold: true, color: ACCENT, charSpacing: 1.4, margin: 0 });
  s.addText("Uncrawled pages     ·     Books outside release     ·     Missing native writing", { x: 3.35, y: 5.37, w: 9.1, h: 0.47, fontFace: F, fontSize: 16, color: SLATE, margin: 0 });
}
{
  const s = slide("LECTURE 3 · SPECIFICATION", "Select candidates; record what arrives", "Selected candidates are the frozen record IDs the acquisition plan will attempt. The acquired inventory is the subset actually received and verified; failures remain visible in the attempt ledger. These illustrative counts make the distinction concrete. Admission to training is a later policy decision.");
  box(s, 0.75, 1.65, 5.75, 3.45, "Selected candidates", "Frozen record IDs from the frame\nSelection rule saved before retrieval\n\nplan-v1: 12,000 IDs", { titleFs: 22, bodyFs: 16, bodyY: 1.02 });
  box(s, 6.8, 1.65, 5.75, 3.45, "Acquired inventory", "Exact files and captures received\nBytes, digests, verified receipts\n\n11,420 received · 580 failed", { fill: TINT, line: ACCENT, titleFs: 22, bodyFs: 16, bodyY: 1.02 });
  s.addText("ILLUSTRATIVE COUNTS", { x: 0.85, y: 5.58, w: 2.75, h: 0.32, fontFace: F, fontSize: 11.5, bold: true, color: ACCENT, charSpacing: 1.4, margin: 0 });
  s.addText("Selected ≠ received     ·     Received ≠ approved for training", { x: 3.6, y: 5.5, w: 8.8, h: 0.47, fontFace: F, fontSize: 17, color: SLATE, margin: 0 });
  srcLine(s, "Illustrative record counts");
}

/* 04 */
{
  const s = slide("LECTURE 3 · SPECIFICATION", "From intent to acquired objects", "A target population is conceptual; an acquisition frame is operational. Selected candidates freeze membership before the network transfer begins. The acquired inventory records what was actually received.");
  const flow = [
    ["Target population", "technical explanations"],
    ["Acquisition frame", "fixed source lists"],
    ["Selected candidates", "frozen record IDs"],
    ["Acquired inventory", "verified bytes + receipts"],
  ];
  const bw = 2.72, gap = 0.35, x0 = 0.55, y = 2.1;
  flow.forEach(([a, b], i) => {
    box(s, x0 + i * (bw + gap), y, bw, 1.75, a, b, { fill: i === 1 ? TINT : "FFFFFF", line: i === 1 ? ACCENT : HAIR, titleFs: 16, bodyFs: 12.5, align: "center", bodyY: 0.84 });
    if (i < flow.length - 1) arrow(s, x0 + i * (bw + gap) + bw + 0.04, y + 0.88, gap - 0.08);
  });
}

exampleCards("Example: a valid sample can still be narrow", "A statistically valid sample represents its acquisition frame, not every population we wish it represented. A news-only frame cannot produce textbooks; a translation-only frame cannot establish native authorship.", [
  ["FRAME A", "News only", "random sampling remains news-heavy\n\nCannot produce textbook coverage"],
  ["FRAME B", "Translated science only", "technical topics may be present\n\nCannot establish native authorship", true],
], "Valid for the frame can still be wrong for the intended population.");

/* 05 */
{
  const s = slide("LECTURE 3 · INVENTORIES", "Candidate ≠ acquired ≠ admitted", "Candidate, acquired, and admitted inventories are different states. Failed transfers belong in the ledger; verified bytes can still be restricted from downstream use. Collapsing the three lists hides both missingness and policy decisions.");
  s.addTable([
    [tableCell("Inventory", "head"), tableCell("Question", "head"), tableCell("Example", "head")],
    [tableCell("Candidate", "strong"), tableCell("Worth attempting?"), tableCell("12 approved educational domains", "accent")],
    [tableCell("Acquired", "strong"), tableCell("What arrived?"), tableCell("8,942 captures with receipts", "accent")],
    [tableCell("Admitted", "strong"), tableCell("What proceeds?"), tableCell("8,310 records under policy v3", "accent")],
  ], { x: 0.75, y: 1.85, w: 11.8, colW: [2.4, 3.8, 5.6], rowH: [0.55, 0.92, 0.92, 0.92], fontFace: F, fontSize: 16, valign: "middle", margin: 0.1, border: { type: "none" } });
}

/* NEW · ACQUISITION SPECIFICATION */
{
  const s = slide("LECTURE 3 · SPECIFICATION", "Write the acquisition specification first", "A practical specification freezes the contribution, unit, language and time scope, frame, origin, selection rule, protected families, and use status. The stop rule is chosen before collection and records which condition actually ended the run.");
  const fields = [
    ["contribution", "Swahili science"], ["unit", "article or pair"],
    ["language", "sw + retained en"], ["time", "2020–2026"],
    ["frame", "pinned release"], ["origin", "native · translated · generated"],
    ["selection", "all or seeded sample"], ["protected", "families + descendants"],
  ];
  fields.forEach(([k, v], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.65 + col * 3.75, y = 1.7 + row * 1.0;
    s.addText(k, { x, y, w: 1.15, h: 0.35, fontFace: MONO, fontSize: 12.5, bold: true, color: ACCENT_DK, margin: 0 });
    s.addText(v, { x: x + 1.1, y, w: 2.4, h: 0.42, fontFace: F, fontSize: k === "origin" ? 9.5 : 11, color: SLATE, margin: 0 });
    s.addShape(pres.shapes.LINE, { x, y: y + 0.7, w: 3.45, h: 0, line: { color: HAIR, width: 0.75 } });
  });
  box(s, 8.25, 1.7, 4.4, 3.95, "STOP RULE", "Choose before collection\n\nframe exhaustion · resource cap · date · coverage target · yield threshold", { fill: TINT, line: ACCENT, titleFs: 15, bodyFs: 15, bodyY: 1.0 });
  s.addText("seed 17 → frozen order → 100,000 successes or exhaustion", { x: 8.55, y: 5.0, w: 3.8, h: 0.55, fontFace: MONO, fontSize: 11.5, color: SLATE, align: "center", margin: 0 });
}

exampleList("Examples of complete stopping rules", "A stop rule is complete when its unit, boundary, ordering, and in-progress behavior are measurable. These examples represent the major forms used in the lecture.", [
  ["FRAME EXHAUSTION", "Attempt every file in revision 012345…"],
  ["RESOURCE CAP", "Stop after 50 GB of verified objects"],
  ["TIME BOUNDARY", "Include captures through 2026-06-30"],
  ["COVERAGE TARGET", "Reach 5,000 records per language × domain cell"],
  ["YIELD THRESHOLD", "Stop below 20 accepts per 1,000 attempts"],
], "Seed 17 freezes candidate order before the 100,000-success cap.");

{
  const s = slide("LECTURE 3 · REPRESENTATIVENESS", "What does representative mean?", "Situational representativeness asks whether the corpus includes the relevant contexts and text types, such as news, textbooks, forums, and scientific articles. Linguistic representativeness asks whether variation within those texts is present, such as technical vocabulary, derivations, and code-switching. Neither alone proves model utility; a controlled training and evaluation comparison is needed.");
  const cards = [
    ["SITUATIONS", "Which kinds of texts?", "news · textbooks · forums\nscientific articles · dialogue"],
    ["LANGUAGE WITHIN TEXTS", "Which forms of expression?", "technical terms · derivations\ncode-switching · long explanations"],
    ["MODEL UTILITY", "Did training help?", "Test with controlled training\nand evaluation"],
  ];
  cards.forEach(([label, heading, body], i) => {
    const x = 0.65 + i * 4.13;
    box(s, x, 1.75, 3.75, 3.75, heading, body, { fill: i === 1 ? TINT : "FFFFFF", line: i === 1 ? ACCENT : HAIR, titleFs: 18, titleY: 0.8, titleH: 0.95, bodyFs: 15, bodyY: 2.05, align: "center" });
    s.addText(label, { x: x + 0.2, y: 2.02, w: 3.35, h: 0.32, fontFace: F, fontSize: 11.5, bold: true, color: ACCENT, charSpacing: 1.3, align: "center", margin: 0 });
  });
  srcLine(s, "Atkins, Clear & Ostler, 1992 · Biber, 1993");
}

/* 06 */
{
  const s = slide("LECTURE 3 · REPRESENTATIVENESS", "Three claims — do not collapse them", "Situational representativeness concerns contexts and genres; linguistic representativeness concerns variation inside those texts. Neither establishes model utility. A training effect requires its own controlled experiment.");
  const rows = [
    ["01", "We acquired textbooks", "source / situational claim"],
    ["02", "The corpus contains long derivations", "corpus-content claim"],
    ["03", "Training improves reasoning", "model-effect claim"],
  ];
  rows.forEach(([n, claim, kind], i) => {
    const y = 1.8 + i * 1.42;
    s.addText(n, { x: 0.8, y, w: 0.7, h: 0.5, fontFace: F, fontSize: 20, bold: true, color: ACCENT, margin: 0 });
    s.addText(claim, { x: 1.65, y, w: 6.65, h: 0.5, fontFace: F, fontSize: 18, bold: true, color: INK, margin: 0 });
    chip(s, kind, 9.15, y + 0.02, 3.15, { h: 0.4, fs: 12.5 });
    if (i < 2) s.addShape(pres.shapes.LINE, { x: 1.65, y: y + 0.98, w: 10.65, h: 0, line: { color: HAIR, width: 0.75 } });
  });
  srcLine(s, "Atkins, Clear & Ostler, 1992 · Biber, 1993");
}

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: write an auditable acquisition hypothesis", "The running hypothesis says the educational component should add independently authored technical explanations missing from a news-heavy corpus. That can be audited at the corpus level; model improvement still requires a controlled training experiment.");
  s.addText("RUNNING HYPOTHESIS", { x: 0.75, y: 1.55, w: 3.0, h: 0.35, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 2, margin: 0 });
  box(s, 0.75, 2.0, 11.8, 2.0, "Educational sources should add independently authored technical explanations", "underrepresented in the news-heavy corpus", { fill: TINT, line: ACCENT, titleFs: 18, titleH: 0.7, bodyFs: 17, align: "center", bodyY: 1.15 });
  box(s, 0.75, 4.45, 5.7, 1.2, "Audit now", "authorship · domain · explanation length", { titleFs: 16, bodyFs: 13.5, bodyY: 0.68, align: "center" });
  box(s, 6.85, 4.45, 5.7, 1.2, "Claim later", "model improvement needs a controlled experiment", { titleFs: 16, bodyFs: 13.5, bodyY: 0.68, align: "center" });
}

/* 07 */
{
  const s = slide("LECTURE 3 · DISTRIBUTIONS", "Collect, audit, and train are different", "The same stored corpus can induce three different distributions. Rare languages may be oversampled for audit, while training later reweights by tokens. Every estimate must name which distribution it describes.");
  const lanes = [
    ["qcollect(d)", "What enters storage?", "attempt · retrieve"],
    ["qaudit(d)", "What gets inspected?", "sample · label"],
    ["qtrain(d)", "What reaches the optimizer?", "mix · pack · repeat"],
  ];
  lanes.forEach(([q, question, actions], i) => {
    const x = 0.65 + i * 4.2;
    box(s, x, 1.95, 3.8, 3.55, question, actions, { fill: i === 1 ? TINT : "FFFFFF", line: i === 1 ? ACCENT : HAIR, titleFs: 16, bodyFs: 14.5, align: "center", bodyY: 2.22 });
    s.addText(q, { x: x + 0.3, y: 3.15, w: 3.2, h: 0.65, fontFace: MONO, fontSize: 23, bold: true, color: i === 1 ? ACCENT_DK : SLATE, align: "center", margin: 0 });
  });
}

/* NEW · DISTRIBUTION WEIGHTS */
{
  const s = slide("LECTURE 3 · DISTRIBUTIONS", "The same group can carry different weights", "The same group may receive different selection probabilities during collection, audit, and training. Restricted and held-out records can be acquired and inspected while receiving zero training probability.");
  const headers = ["Broad web", "Rare technical", "Restricted", "Held-out eval"];
  headers.forEach((h, i) => s.addText(h, { x: 2.45 + i * 2.5, y: 1.55, w: 2.2, h: 0.42, fontFace: F, fontSize: 13, bold: true, color: INK, align: "center", margin: 0 }));
  s.addText("DISTRIBUTION", { x: 0.65, y: 1.55, w: 1.65, h: 0.35, fontFace: F, fontSize: 11, bold: true, color: MUTED, charSpacing: 1.3, margin: 0 });
  const rows = [["qcollect", "attempted", 90,25,35,20],["qaudit", "inspected",35,90,70,45],["qtrain", "exposed",55,80,0,0]];
  rows.forEach(([q, sub, ...weights], r) => {
    const y = 2.25 + r * 1.35;
    s.addText(q, { x: 0.65, y, w: 1.7, h: 0.38, fontFace: MONO, fontSize: 16, bold: true, color: INK, margin: 0 });
    s.addText(sub, { x: 0.65, y: y + 0.42, w: 1.7, h: 0.3, fontFace: F, fontSize: 11.5, color: MUTED, margin: 0 });
    weights.forEach((weight, i) => {
      const n = Number(weight);
      if (!n) s.addText("—", { x: 2.45 + i * 2.5, y: y + 0.08, w: 2.2, h: 0.45, fontFace: F, fontSize: 22, color: FAINT, align: "center", margin: 0 });
      else {
        const d = 0.22 + n * 0.0065;
        s.addShape(pres.shapes.OVAL, { x: 3.55 + i * 2.5 - d / 2, y: y + 0.35 - d / 2, w: d, h: d, fill: { color: ACCENT }, line: { type: "none" } });
      }
    });
    s.addShape(pres.shapes.LINE, { x: 0.65, y: y + 1.05, w: 11.95, h: 0, line: { color: HAIR, width: 0.75 } });
  });
}

{
  const s = slide("LECTURE 3 · EXAMPLE", "A stratum is a pre-defined subgroup", "A stratum is a non-overlapping subgroup defined before sampling. This running example crosses source, language, domain, and origin so the audit has an explicit population.");
  s.addText("Swahili × science × translated", { x: 1.8, y: 1.65, w: 9.7, h: 0.8, fontFace: MONO, fontSize: 28, bold: true, color: ACCENT_DK, align: "center", margin: 0, shape: pres.shapes.ROUNDED_RECTANGLE, fill: { color: TINT }, line: { color: ACCENT, width: 1 } });
  [["SOURCE","Repository B"],["LANGUAGE","Swahili"],["DOMAIN","Science"],["ORIGIN","Translated"]].forEach(([a,b],i) => box(s, 0.7 + i * 3.05, 3.0, 2.7, 1.7, a, b, { titleFs: 12.5, bodyFs: 18, bodyY: 0.92, align: "center" }));
}

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: precision determines audit size", "At 95 percent confidence, the conservative planning value p-star equals 0.5. A margin of plus or minus ten percentage points needs about 96 records, while plus or minus five points needs about 385 in a large stratum.");
  s.addText("n₀ ≈ z²p*(1 − p*) / ε²", { x: 2.2, y: 1.58, w: 8.9, h: 0.7, fontFace: MONO, fontSize: 25, bold: true, color: INK, align: "center", margin: 0 });
  box(s, 0.9, 2.65, 5.55, 2.55, "96", "records for roughly ±10 points", { titleFs: 42, titleColor: ACCENT, bodyFs: 18, bodyY: 1.4, align: "center" });
  box(s, 6.85, 2.65, 5.55, 2.55, "385", "records for roughly ±5 points", { titleFs: 42, titleColor: ACCENT, bodyFs: 18, bodyY: 1.4, align: "center" });
  s.addText("95% confidence · large stratum · p* = 0.5", { x: 0.9, y: 5.75, w: 11.5, h: 0.45, fontFace: F, fontSize: 16, color: MUTED, align: "center", margin: 0 });
}

/* 08 */
{
  const s = slide("LECTURE 3 · STRATIFIED AUDIT", "Balanced inspection, unbalanced corpus", "The audit takes 100 records from each source. A simple average gives equal weight to sources, while the population estimate weights by document count. Both are valid estimands, but they answer different questions.");
  box(s, 0.7, 1.75, 3.4, 2.55, "Source A", "9,000 documents\n80 / 100 pass", { fill: "FFFFFF", line: HAIR, titleFs: 20, bodyFs: 17, align: "center", bodyY: 1.0 });
  box(s, 4.35, 1.75, 3.4, 2.55, "Source B", "1,000 documents\n20 / 100 pass", { fill: "FFFFFF", line: HAIR, titleFs: 20, bodyFs: 17, align: "center", bodyY: 1.0 });
  stat(s, 8.25, 1.95, 1.8, "50%", "equal-source average", { align: "center", fs: 34 });
  stat(s, 10.45, 1.95, 1.8, "74%", "document-weighted estimate", { align: "center", fs: 34 });
  s.addText("0.9(0.8) + 0.1(0.2) = 0.74", { x: 8.15, y: 4.15, w: 4.25, h: 0.55, fontFace: MONO, fontSize: 18, bold: true, color: SLATE, align: "center", margin: 0 });
}

/* 09 */
{
  const s = slide("LECTURE 3 · RARE COVERAGE", "Ten examples can tell you almost nothing", "For a category with 0.5 percent prevalence, ten random draws miss it about 95 percent of the time. Reaching a 95 percent chance of seeing at least one requires 598 independent draws. Rare-category auditing needs its own sampling design.");
  s.addText("P(0) = (1 − p)ⁿ", { x: 0.8, y: 1.75, w: 4.0, h: 0.8, fontFace: F, fontSize: 29, bold: true, color: INK, margin: 0 });
  stat(s, 0.8, 3.05, 2.65, "0.5%", "category prevalence", { fs: 38 });
  stat(s, 4.05, 3.05, 2.65, "10", "random records inspected", { fs: 38 });
  stat(s, 7.3, 3.05, 2.65, "95.1%", "chance of seeing none", { fs: 38 });
  stat(s, 10.55, 3.05, 2.0, "598", "draws for 95% chance of ≥1", { fs: 38, labelFs: 11.5 });
}

/* 10 */
{
  const s = slide("LECTURE 3 · SOURCE PORTFOLIO", "Different sources cover different blind spots", "A source portfolio combines broad web, structured reference material, technical collections, code, conversation, and generated derivatives. The source name alone is never a quality guarantee.");
  s.addTable([
    [tableCell("Source family", "head"), tableCell("Typical route", "head"), tableCell("Preserve", "head")],
    [tableCell("Broad web", "strong"), tableCell("dated crawl / release"), tableCell("URL · capture · archive locator", "accent")],
    [tableCell("Reference · books", "strong"), tableCell("dump / permitted edition"), tableCell("revision · page · edition · rights", "accent")],
    [tableCell("Science · math", "strong"), tableCell("papers / problem banks"), tableCell("version · equations · original split", "accent")],
    [tableCell("Code", "strong"), tableCell("repository snapshot"), tableCell("commit · path · notices", "accent")],
    [tableCell("Conversation", "strong"), tableCell("approved export"), tableCell("thread · time · authority", "accent")],
    [tableCell("Translated · generated", "strong"), tableCell("fixed release / run"), tableCell("parents · model · prompt · review", "accent")],
  ], { x: 0.55, y: 1.65, w: 12.2, colW: [3.0, 3.55, 5.65], rowH: [0.46, 0.62, 0.62, 0.62, 0.62, 0.62, 0.62], fontFace: F, fontSize: 13.5, valign: "middle", margin: 0.085, border: { type: "none" } });
  srcLine(s, "Dolma (Soldaini et al., 2024)");
}

exampleCards("Example: reuse a corpus or acquire the source?", "Reusing a released corpus saves engineering effort but inherits upstream reachability, filtering, and discarded structure. Starting from raw material preserves more options while increasing storage, extraction, review, and rights work.", [
  ["RELEASED CORPUS", "Faster and cheaper", "inherits reachability\nfilters · discarded structure\nmissing timestamps"],
  ["RAW SOURCE", "More options, more work", "storage · extraction\nnormalization · review\nrights evidence", true],
], "Choose by additional usable coverage—not advertised token count.");

/* 11 */
{
  const s = slide("LECTURE 3 · MULTILINGUAL SOURCES", "One label hides different acquisition histories", "FineWeb2, CulturaX, HPLT, Wikimedia, and OPUS are not interchangeable warehouses. Each has a different upstream population, processing history, metadata contract, and language coverage.");
  const sources = [
    ["FineWeb2", "1,000+", "language–script slices", "Common Crawl"],
    ["CulturaX", "167", "languages", "mC4 + OSCAR"],
    ["HPLT", "mono + parallel", "release variants", "web + archives"],
    ["Wikimedia", "revisioned", "reference text", "language dumps"],
    ["OPUS", "aligned", "parallel corpora", "many collections"],
  ];
  sources.forEach(([name, big, mid, sub], i) => {
    const x = 0.55 + i * 2.49;
    box(s, x, 1.82, 2.25, 3.75, name, sub, { fill: i < 3 ? TINT : "FFFFFF", line: i < 3 ? ACCENT : HAIR, titleFs: 16, bodyFs: 12, align: "center", bodyY: 2.86 });
    s.addText(big, { x: x + 0.12, y: 2.86, w: 2.01, h: 0.65, fontFace: F, fontSize: big.length > 9 ? 20 : 28, bold: true, color: ACCENT_DK, align: "center", margin: 0 });
    s.addText(mid, { x: x + 0.12, y: 3.62, w: 2.01, h: 0.55, fontFace: F, fontSize: 12.5, color: MUTED, align: "center", margin: 0 });
  });
  srcLine(s, "FineWeb2 (Penedo et al., 2025) · CulturaX (Nguyen et al., 2023) · HPLT (de Gibert et al., 2024)");
}

/* NEW · UPSTREAM OVERLAP */
{
  const s = slide("LECTURE 3 · SOURCE OVERLAP", "Dataset names do not define a union", "Separately named web corpora can contain the same underlying page. Published token counts therefore cannot simply be added; preserve upstream collection, URL, timestamp, record ID, and repository revision.");
  [[1.0,1.55,"FineWeb2"],[3.15,1.55,"CulturaX"],[2.08,3.3,"HPLT"]].forEach(([x,y,label]) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: 2.9, h: 2.9, fill: { color: TINT, transparency: 35 }, line: { color: ACCENT, width: 1.5 } });
    s.addText(label, { x, y: y + 1.15, w: 2.9, h: 0.45, fontFace: F, fontSize: 18, bold: true, color: ACCENT_DK, align: "center", margin: 0 });
  });
  s.addText("same page", { x: 2.55, y: 3.18, w: 1.65, h: 0.4, fontFace: F, fontSize: 14, bold: true, color: INK, align: "center", margin: 0 });
  s.addShape(pres.shapes.LINE, { x: 7.1, y: 1.65, w: 0, h: 4.6, line: { color: HAIR, width: 1 } });
  s.addText("PRESERVE UPSTREAM IDENTITY", { x: 7.5, y: 1.65, w: 4.9, h: 0.35, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 1.8, margin: 0 });
  ["collection or crawl","original URL","capture or publication time","source record ID","repository path or commit"].forEach((t,i) => {
    s.addText(t, { x: 7.5, y: 2.2 + i * 0.62, w: 4.8, h: 0.38, fontFace: F, fontSize: 14, color: INK, margin: 0 });
    s.addShape(pres.shapes.LINE, { x: 7.5, y: 2.65 + i * 0.62, w: 4.8, h: 0, line: { color: HAIR, width: 0.75 } });
  });
}

/* 12 */
{
  const s = slide("LECTURE 3 · WEB ARCHIVES", "WARC, WAT, and WET are not interchangeable", "WARC preserves the captured response, WAT derived metadata, and WET extracted text. Choosing WET means accepting an upstream extractor and any structure it discarded.");
  const cols = [
    ["WARC", "raw response", "HTTP headers\nHTML · media\ncrawl metadata", "most evidence"],
    ["WAT", "derived metadata", "links\nheaders\ncomputed fields", "structure"],
    ["WET", "extracted text", "plaintext\nminimal metadata\nno original layout", "convenience"],
  ];
  cols.forEach(([name, sub, body, keep], i) => {
    const x = 0.65 + i * 4.2;
    box(s, x, 1.78, 3.8, 4.15, name, body, { fill: CODE_BG, line: HAIR, titleFs: 20, bodyFs: 15, bodyY: 1.42 });
    s.addText(sub, { x: x + 0.22, y: 2.34, w: 3.36, h: 0.32, fontFace: F, fontSize: 12.5, color: FAINT, margin: 0 });
    chip(s, keep, x + 0.7, 5.12, 2.4, { h: 0.42, fs: 12.5 });
  });
  srcLine(s, "Common Crawl — Get Started: WARC, WAT, and WET");
}

exampleCards("Example: WET may have already removed the evidence", "If the research question asks whether a lesson contains a results table, WET plaintext may have flattened the table, removed links, and discarded the original HTML. WARC preserves the response needed to answer structural questions.", [
  ["QUESTION", "Does this lesson contain a results table?", "layout · header cells · links · document boundary"],
  ["STARTING FROM WET", "Only plaintext remains", "table structure flattened\nlinks may be absent\noriginal HTML unavailable", true],
], "When the question depends on structure, begin from WARC.", "Common Crawl — WARC, WAT, and WET");

/* NEW · WEB IDENTITY */
{
  const s = slide("LECTURE 3 · WEB IDENTITY", "A URL is a location — not a frozen object", "The same URL can change or redirect. An archived capture adds time and archive location; a WARC record identifies one stored crawl object. Keep all three identities distinct.");
  const cards = [
    ["LOCATION", "URL", "example.edu/lesson-7", "can change or redirect"],
    ["TIME + ARCHIVE", "Capture", "2026-02-14 08:31Z", "one observed response"],
    ["STORED OBJECT", "WARC record", "file + offset + length", "retrieved crawl bytes"],
  ];
  cards.forEach(([tag,h,code,sub],i) => {
    const x = 0.7 + i * 4.2;
    box(s, x, 1.85, 3.65, 3.7, h, sub, { fill: i === 1 ? TINT : "FFFFFF", line: i === 1 ? ACCENT : HAIR, titleFs: 22, bodyFs: 13.5, align: "center", bodyY: 2.8 });
    s.addText(tag, { x: x + 0.25, y: 2.42, w: 3.15, h: 0.3, fontFace: F, fontSize: 11.5, bold: true, color: ACCENT, charSpacing: 1.5, align: "center", margin: 0 });
    s.addText(code, { x: x + 0.25, y: 3.5, w: 3.15, h: 0.45, fontFace: MONO, fontSize: 13, color: SLATE, align: "center", margin: 0 });
    if (i < 2) arrow(s, x + 3.75, 3.7, 0.35);
  });
}

/* 13 */
{
  const s = slide("LECTURE 3 · REPRODUCIBILITY", "Discover → freeze → retrieve", "Dynamic search and retrieval in one script make reruns ambiguous. Freeze selected index rows first, then retrieve exactly those archive ranges. Discovery changes and transfer failures become separately diagnosable.");
  const stages = [
    ["01", "Discover", "crawl · query · constraints"],
    ["02", "Freeze", "immutable membership plan"],
    ["03", "Retrieve", "payloads · attempts · receipts"],
  ];
  stages.forEach(([n, h, b], i) => {
    const x = 0.9 + i * 4.15;
    s.addText(n, { shape: pres.shapes.OVAL, x: x + 1.45, y: 1.75, w: 0.58, h: 0.58, fill: { color: ACCENT }, line: { type: "none" }, fontFace: F, fontSize: 14, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
    box(s, x, 2.55, 3.45, 2.25, h, b, { fill: i === 1 ? TINT : "FFFFFF", line: i === 1 ? ACCENT : HAIR, titleFs: 20, bodyFs: 14, align: "center", bodyY: 1.05 });
    if (i < 2) arrow(s, x + 3.52, 3.67, 0.55);
  });
  s.addText("offset 120,000 + length 8,000 → bytes 120000–127999", { x: 1.3, y: 5.55, w: 10.75, h: 0.5, fontFace: MONO, fontSize: 16, bold: true, color: SLATE, align: "center", margin: 0 });
}

exampleCards("Example: Monday and Friday are different frames", "A script that searches a live sitemap and downloads until it has five thousand successes can silently substitute new pages for old failures. Freezing membership before retrieval makes both runs attempt the same records.", [
  ["MONDAY", "Live sitemap", "download first 5,000 eligible URLs"],
  ["BETWEEN RUNS", "The site changes", "new pages · removals\nredirects · recovered servers", true],
  ["FRIDAY", "Different membership", "new successes replace old failures"],
], "Save the candidate list first.");

codeExample("Example: freeze one archive record", "The frozen plan identifies one exact archive record by crawl, URL, file, offset, length, and capture time. Discovery can change later without changing the plan being retrieved.", [
  '{',
  '  "plan_id": "technical-web-pilot-v1",',
  '  "crawl": "CC-MAIN-YYYY-NN",',
  '  "url": "https://example.edu/physics/lesson-7",',
  '  "filename": "crawl-data/.../file.warc.gz",',
  '  "offset": 120000,',
  '  "length": 8000,',
  '  "capture_time": "2026-02-14T08:31:04Z"',
  '}',
].join("\n"), ["crawl", "URL", "archive file", "offset + length", "capture time"]);

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: retrieve the exact byte range", "For an archive record at offset 120,000 with length 8,000, the inclusive HTTP byte range ends at 127,999. The client should require a partial-content response, validate Content-Range, and read exactly the planned length.");
  s.addText("end = offset + length − 1", { x: 2.5, y: 1.55, w: 8.3, h: 0.7, fontFace: MONO, fontSize: 28, bold: true, color: INK, align: "center", margin: 0 });
  [["120,000","offset"],["8,000","length"],["120000–127999","inclusive HTTP range"]].forEach(([v,l],i) => stat(s, 1.0 + i * 4.15, 2.75, 3.0, v, l, { align: "center", fs: i === 2 ? 28 : 36 }));
  chip(s, "require HTTP 206", 1.25, 5.4, 3.1, { h: 0.55, fs: 14 });
  chip(s, "verify Content-Range", 5.1, 5.4, 3.1, { h: 0.55, fs: 14 });
  chip(s, "read exactly 8,000 bytes", 8.95, 5.4, 3.1, { h: 0.55, fs: 14 });
}

/* 14 */
{
  const s = slide("LECTURE 3 · SNAPSHOTS", "Pin the object — not the landing page", "A repository name is a discovery address, not an immutable object. Direct crawls similarly need a frozen frontier and explicit budgets. A reproducible receipt binds revision, path, size, and digest.");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.55, y: 1.75, w: 6.1, h: 4.55, rectRadius: 0.08, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
  s.addText("REPOSITORY RECEIPT", { x: 0.85, y: 2.05, w: 3.2, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 2, margin: 0 });
  s.addText([
    { text: "repo_id   organization/dataset", options: { breakLine: true } },
    { text: "revision  0123456789abcdef…", options: { breakLine: true, color: ACCENT_DK, bold: true } },
    { text: "path      data/train-000.parquet", options: { breakLine: true } },
    { text: "bytes     184234182", options: { breakLine: true } },
    { text: "sha256    f61d…", options: { breakLine: true } },
    { text: "status    verified", options: { color: TEAL, bold: true } },
  ], { x: 0.85, y: 2.65, w: 5.45, h: 2.85, fontFace: MONO, fontSize: 14, color: SLATE, margin: 0, lineSpacingMultiple: 1.35 });
  s.addText("CRAWL FRONTIER", { x: 7.05, y: 2.05, w: 3.2, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 2, margin: 0 });
  const frontier = ["seed domains", "sitemaps + feeds", "link rules", "depth + domain budgets", "rate + stop rules"];
  frontier.forEach((t, i) => chip(s, t, 7.05 + (i % 2) * 2.75, 2.65 + Math.floor(i / 2) * 0.82, 2.5, { h: 0.48, fs: 12.5, fill: i === 3 ? TINT : CODE_BG, line: { color: i === 3 ? ACCENT : HAIR, width: 1 } }));
}

codeExample("Example: pin repository inputs in code", "A repository name is a discovery address. The source specification pins an immutable revision and file pattern; the receipt later records the exact paths, sizes, and digests actually transferred.", [
  'source_spec = {',
  '  "repo_id": "organization/example-dataset",',
  '  "commit": "0123456789abcdef…",',
  '  "files": ["data/*.parquet", "README.md"]',
  '}',
  '',
  'snapshot_download(',
  '  revision=source_spec["commit"],',
  '  allow_patterns=source_spec["files"]',
  ')',
].join("\n"), ["exact path", "file size", "SHA-256", "verified status"], "Streaming changes access—not source identity.");

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: one fast publisher can dominate", "If Publisher A adds one thousand pages per day and Publisher B adds ten, unrestricted traversal can make A dominate the corpus. A per-domain budget can reduce domination, but changes the resulting distribution.");
  box(s, 0.9, 1.7, 5.55, 2.65, "Publisher A", "1,000 new pages per day", { titleFs: 22, bodyFs: 20, bodyY: 1.35, align: "center" });
  box(s, 6.85, 1.7, 5.55, 2.65, "Publisher B", "10 new pages per day", { titleFs: 22, bodyFs: 20, bodyY: 1.35, align: "center" });
}

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: every request becomes an attempt record", "Attempt records separate provider reliability from selection and admission. Redirects, errors, bytes, timestamps, and retry counts remain visible instead of disappearing from the acquired inventory.");
  s.addTable([
    [tableCell("Attempt field", "head"), tableCell("Recorded value", "head")],
    [tableCell("requested_url", "strong"), tableCell("https://example.edu/lesson-7")],
    [tableCell("final_url", "strong"), tableCell("https://www.example.edu/lesson-7")],
    [tableCell("status · MIME", "strong"), tableCell("200 · text/html")],
    [tableCell("bytes · time", "strong"), tableCell("184,203 · 2026-02-14 08:31Z")],
    [tableCell("failure · retries", "strong"), tableCell("none · 0")],
  ], { x: 0.85, y: 1.55, w: 11.6, colW: [3.5, 8.1], rowH: [0.55,0.72,0.72,0.72,0.72,0.72], fontFace: F, fontSize: 15, valign: "middle", margin: 0.1, border: { type: "none" } });
}

exampleList("Example: access permission is not training permission", "Crawler access, training use, and redistribution are three separate reviewed decisions. Robots.txt governs automated requesting behavior; it does not function as a general data license.", [
  ["CRAWLER ACCESS", "May this client request this path now?"],
  ["TRAINING USE", "May this artifact update model weights?"],
  ["REDISTRIBUTION", "May raw or transformed text be published?"],
], "robots.txt is not a data license.", "RFC 9309 — Robots Exclusion Protocol");

/* 15 */
{
  const s = slide("LECTURE 3 · IDENTITY", "Location, record, and content answer different questions", "A URL may change, a record ID identifies one source-version item, and a digest identifies one byte sequence. These identities should be linked but never substituted for one another.");
  const ids = [
    ["Location", "https://example.org/article/42", "where?"],
    ["Record", "source + revision + upstream ID", "which source object?"],
    ["Content", "SHA-256(bytes)", "which exact bytes?"],
  ];
  ids.forEach(([h, ex, q], i) => {
    const y = 1.72 + i * 1.43;
    s.addText(q, { x: 0.7, y: y + 0.18, w: 2.05, h: 0.36, fontFace: F, fontSize: 13, bold: true, color: ACCENT, charSpacing: 1.2, margin: 0 });
    s.addText(h, { x: 2.85, y: y + 0.07, w: 2.0, h: 0.5, fontFace: F, fontSize: 19, bold: true, color: INK, margin: 0 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.0, y, w: 7.55, h: 0.86, rectRadius: 0.06, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
    s.addText(ex, { x: 5.25, y: y + 0.19, w: 7.05, h: 0.42, fontFace: MONO, fontSize: 14, color: i === 2 ? ACCENT_DK : SLATE, bold: i === 2, margin: 0 });
  });
}

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: preserve field boundaries in identity", "Naively concatenating identity fields can make distinct tuples look identical. Serialize a structured array of source, revision, and upstream ID before hashing.");
  box(s, 0.9, 1.7, 5.55, 2.8, '("ab", "c")', 'naive concatenation → "abc"', { titleFs: 25, titleColor: ACCENT_DK, bodyFs: 19, bodyY: 1.45, align: "center" });
  box(s, 6.85, 1.7, 5.55, 2.8, '("a", "bc")', 'naive concatenation → "abc"', { titleFs: 25, titleColor: ACCENT_DK, bodyFs: 19, bodyY: 1.45, align: "center" });
  box(s, 2.2, 4.88, 8.95, 1.12, "FIX", "Serialize [source, revision, upstream_id] before hashing", { fill: TINT, line: ACCENT, titleFs: 12, bodyFs: 16, bodyY: 0.48, align: "center" });
}

/* NEW · STATE MACHINE */
{
  const s = slide("LECTURE 3 · STATE", "Acquisition state is not admission state", "Acquisition state describes whether bytes were planned, fetched, verified, and committed. Admission state describes whether a verified record may proceed. A byte-perfect record can still be restricted or withdrawn.");
  s.addText("ACQUISITION STATE", { x: 0.65, y: 1.45, w: 2.6, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 2, margin: 0 });
  ["planned","fetching","received","verified","committed"].forEach((t,i) => {
    chip(s, t, 0.65 + i * 2.42, 1.95, 2.0, { h: 0.5, fs: 12.5, fill: i === 4 ? TINT : "FFFFFF", line: { color: i === 4 ? ACCENT : HAIR, width: 1 } });
    if (i < 4) arrow(s, 2.7 + i * 2.42, 2.2, 0.3);
  });
  s.addText("fetch / verification exception", { x: 0.9, y: 2.95, w: 2.65, h: 0.3, fontFace: F, fontSize: 11.5, color: MUTED, margin: 0 });
  s.addText("↘", { x: 4.2, y: 2.82, w: 0.5, h: 0.45, fontFace: F, fontSize: 22, color: ACCENT, margin: 0 });
  s.addText("failed     quarantined", { x: 4.8, y: 2.95, w: 3.0, h: 0.35, fontFace: F, fontSize: 13, bold: true, color: SLATE, align: "center", margin: 0 });
  s.addText("↗", { x: 8.0, y: 2.82, w: 0.5, h: 0.45, fontFace: F, fontSize: 22, color: ACCENT, margin: 0 });
  s.addText("retry / review", { x: 9.0, y: 2.95, w: 2.0, h: 0.3, fontFace: F, fontSize: 11.5, color: MUTED, margin: 0 });
  s.addShape(pres.shapes.LINE, { x: 0.65, y: 3.65, w: 12.0, h: 0, line: { color: HAIR, width: 1 } });
  s.addText("ADMISSION STATE", { x: 0.65, y: 4.05, w: 2.6, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 2, margin: 0 });
  ["pending","admitted","restricted","withdrawn"].forEach((t,i) => chip(s, t, 0.65 + i * 3.08, 4.58, 2.65, { h: 0.52, fs: 13, fill: i === 1 ? TINT : "FFFFFF", line: { color: i === 1 ? ACCENT : HAIR, width: 1 } }));
}

/* 16 */
{
  const s = slide("LECTURE 3 · TRANSACTIONS", "Commit receipts only after bytes are safe", "The preferred failure mode is an orphan object, not a committed receipt pointing to partial bytes. Idempotent reruns reuse stable record and content identities instead of duplicating corpus membership.");
  const steps = ["temp write", "close", "verify", "hash", "atomic move", "commit receipt"];
  const x0 = 0.6, bw = 1.68, gap = 0.32, y = 1.82;
  steps.forEach((t, i) => {
    box(s, x0 + i * (bw + gap), y, bw, 1.12, String(i + 1).padStart(2, "0"), t, { fill: i === 5 ? TINT : "FFFFFF", line: i === 5 ? ACCENT : HAIR, titleFs: 13, bodyFs: 12.5, align: "center", bodyY: 0.56, titleH: 0.25 });
    if (i < steps.length - 1) arrow(s, x0 + i * (bw + gap) + bw + 0.03, y + 0.56, gap - 0.06);
  });
  const states = ["planned", "fetching", "received", "verified", "committed"];
  s.addText("ACQUISITION STATE", { x: 0.6, y: 3.62, w: 2.5, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 2, margin: 0 });
  states.forEach((t, i) => {
    chip(s, t, 0.6 + i * 2.22, 4.2, 1.8, { h: 0.48, fs: 12.5, fill: i === 4 ? TINT : CODE_BG, line: { color: i === 4 ? ACCENT : HAIR, width: 1 } });
    if (i < states.length - 1) arrow(s, 2.47 + i * 2.22, 4.44, 0.28);
  });
  s.addText("failed / quarantined", { x: 3.28, y: 5.12, w: 2.5, h: 0.36, fontFace: F, fontSize: 13, color: MUTED, italic: true, align: "center", margin: 0 });
}

/* NEW · FAILURE INJECTION */
{
  const s = slide("LECTURE 3 · FAILURE TESTING", "A retry loop is not a restart strategy", "Idempotency means the same immutable plan does not create duplicate corpus membership. Inject failures at transaction boundaries and verify the expected state before trusting the pipeline.");
  s.addTable([
    [tableCell("Injected failure", "head"), tableCell("Expected state", "head")],
    [tableCell("Before any bytes", "strong"), tableCell("plan remains pending")],
    [tableCell("Halfway through temporary write", "strong"), tableCell("no committed receipt")],
    [tableCell("After object move, before receipt", "strong"), tableCell("orphan object may exist")],
    [tableCell("After receipt commit", "strong"), tableCell("restart recognizes completion")],
  ], { x: 0.7, y: 1.6, w: 11.9, colW: [6.5,5.4], rowH: [0.52,0.75,0.75,0.75,0.75], fontFace: F, fontSize: 15, valign: "middle", margin: 0.1, border: { type: "none" } });
  box(s, 0.7, 5.65, 11.9, 0.78, "Same immutable plan twice", "stable record identity · stable content identity · no duplicate membership", { fill: TINT, line: TINT, titleFs: 15, bodyFs: 13.5, bodyY: 0.24 });
}

/* 17 */
{
  const s = slide("LECTURE 3 · CHECKSUMS", "A hash identifies bytes — evidence gives it meaning", "Computing a digest provides content identity. Comparing it with an independently expected digest supports the claim that the intended bytes were received. The record must also say which representation was hashed.");
  s.addText("h = SHA256(x)", { x: 0.8, y: 1.85, w: 4.5, h: 0.75, fontFace: MONO, fontSize: 28, bold: true, color: INK, margin: 0 });
  box(s, 0.8, 3.05, 5.35, 2.2, "No independent digest", "stable content identity\n≠ proof of intended payload", { fill: "FFFFFF", line: HAIR, titleFs: 18, bodyFs: 16, bodyY: 1.05, align: "center" });
  box(s, 7.15, 3.05, 5.35, 2.2, "Expected digest h*", "h = h*\nsupports expected-byte claim", { fill: TINT, line: ACCENT, titleFs: 18, bodyFs: 16, bodyY: 1.05, align: "center" });
  arrow(s, 6.28, 4.15, 0.72);
}

exampleList("Example: one source can have several valid digests", "A digest identifies one byte representation. The raw capture, decompressed response, extracted text, normalized text, and training shard can each have their own valid digest, so the receipt must name which representation was hashed.", [
  ["RAW CAPTURE", "compressed WARC record"],
  ["HTTP PAYLOAD", "decompressed response body"],
  ["EXTRACTED TEXT", "UTF-8 article text"],
  ["NORMALIZED TEXT", "policy-versioned transformation"],
  ["TRAINING SHARD", "Parquet or packed-token artifact"],
], "A checksum field without a representation is ambiguous.");

/* 18 */
{
  const s = slide("LECTURE 3 · YIELD", "Estimate usable tokens before scaling", "Yield combines frame size, fetch success, conditional retention, and retained-record length under a named tokenizer. This is an operational planning estimate, not a uniqueness or capability claim.");
  s.addText("T̂  =  N  ×  p̂f  ×  p̂a|f  ×  ℓ̄a", { x: 0.75, y: 1.65, w: 11.85, h: 0.8, fontFace: F, fontSize: 29, bold: true, color: INK, align: "center", margin: 0 });
  const vals = [
    ["1,000,000", "candidate records"], ["0.97", "fetch succeeds"],
    ["0.60", "retained if fetched"], ["500", "mean retained tokens"],
  ];
  vals.forEach(([v, l], i) => stat(s, 0.65 + i * 3.14, 3.0, 2.7, v, l, { align: "center", fs: 31 }));
  s.addShape(pres.shapes.LINE, { x: 1.1, y: 4.92, w: 11.1, h: 0, line: { color: HAIR, width: 1 } });
  stat(s, 4.35, 5.15, 4.6, "291,000,000", "estimated retained tokens", { align: "center", fs: 35 });
  srcLine(s, "Illustrative pilot calculation; not a measured corpus result");
}

exampleCards("Example: retries help transient—not permanent—failures", "Fetch probability is defined under a finite retry policy. Retrying can repair dropped connections and temporary service errors, but cannot repair removed pages, authentication rules, deterministic crawler rejection, or corrupt archived objects.", [
  ["TRANSIENT", "Retry can help", "dropped connection\ntemporary 503\nshort-lived timeout", true],
  ["PERMANENT OR POLICY", "Retry cannot repair", "404 / 410 · authentication\ncrawler rejection\ncorrupt archived object"],
], "Example policy: at most 3 attempts over 24 hours.");

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: estimate heterogeneous yield by stratum", "Yield should be estimated separately when source families differ. One high-success repository should not hide a low-yield historical web stratum.");
  s.addTable([
    [tableCell("Source", "head"), tableCell("Candidates", "head"), tableCell("Fetch", "head"), tableCell("Retain | fetched", "head"), tableCell("Mean tokens", "head")],
    [tableCell("Pinned repository", "strong"), tableCell("100k"), tableCell("99%"), tableCell("82%"), tableCell("650")],
    [tableCell("Historical web", "strong"), tableCell("600k"), tableCell("76%"), tableCell("48%"), tableCell("420")],
    [tableCell("Publisher export", "strong"), tableCell("300k"), tableCell("96%"), tableCell("71%"), tableCell("780")],
  ], { x: 0.65, y: 1.6, w: 12.0, colW: [3.3,2.0,1.7,2.7,2.3], rowH: [0.58,0.8,0.8,0.8], fontFace: F, fontSize: 14.5, valign: "middle", margin: 0.09, border: { type: "none" } });
  s.addText("T̂ = Σₕ Nₕ p̂f,h p̂a|f,h ℓ̄a,h", { x: 2.1, y: 5.15, w: 9.1, h: 0.6, fontFace: MONO, fontSize: 21, bold: true, color: ACCENT_DK, align: "center", margin: 0 });
  srcLine(s, "Illustrative planning values");
}

/* NEW · PILOT UNCERTAINTY */
{
  const s = slide("LECTURE 3 · PILOT DESIGN", "A convenient pilot can mislead", "Sample candidates before knowing whether retrieval succeeds when the estimand is frame-level yield. The finite-population variance formula quantifies random-sampling uncertainty; it cannot repair a biased frame, correlated records, or annotation error.");
  s.addText("Var(p̂) ≈ (1 − n/N) · s²y / n", { x: 0.7, y: 1.52, w: 7.2, h: 0.62, fontFace: MONO, fontSize: 25, bold: true, color: INK, margin: 0 });
  s.addText("random-sampling uncertainty", { x: 8.7, y: 1.72, w: 3.8, h: 0.35, fontFace: F, fontSize: 13, color: MUTED, align: "right", margin: 0 });
  s.addShape(pres.shapes.LINE, { x: 0.7, y: 2.35, w: 11.8, h: 0, line: { color: HAIR, width: 1 } });
  const cards = [["Sample first","before knowing retrieval success"],["Report clusters","domain · date · file type"],["4× the sample","roughly halves standard error"]];
  cards.forEach(([h,b],i) => box(s, 0.7 + i * 4.08, 2.75, 3.75, 2.0, h, b, { fill: "FFFFFF", line: HAIR, titleColor: ACCENT_DK, titleFs: 21, bodyFs: 14, bodyY: 1.08 }));
}

/* 19 */
{
  const s = slide("LECTURE 3 · CHARACTERIZATION", "Documents and tokens tell different stories", "Document shares and token shares answer different questions. Source concentration adds another view: a corpus spread across four equal sources has an effective source count of four, while domination by one source pushes the count toward one.");
  const rows = [
    ["Arabic news", 42, 61], ["Native Arabic science", 4, 2],
    ["Translated Arabic STEM", 18, 13], ["English science", 21, 17], ["Code", 15, 7],
  ];
  s.addText("DOCUMENTS", { x: 3.9, y: 1.55, w: 2.2, h: 0.3, fontFace: F, fontSize: 11.5, bold: true, color: SLATE, charSpacing: 1.5, margin: 0 });
  s.addText("TOKENS", { x: 8.2, y: 1.55, w: 2.2, h: 0.3, fontFace: F, fontSize: 11.5, bold: true, color: ACCENT_DK, charSpacing: 1.5, margin: 0 });
  rows.forEach(([name, d, t], i) => {
    const y = 2.0 + i * 0.75;
    s.addText(name, { x: 0.65, y, w: 2.9, h: 0.35, fontFace: F, fontSize: 13.5, color: INK, margin: 0 });
    s.addShape(pres.shapes.RECTANGLE, { x: 3.9, y: y + 0.05, w: d * 0.055, h: 0.22, fill: { color: SLATE }, line: { type: "none" } });
    s.addText(`${d}%`, { x: 7.0, y: y - 0.02, w: 0.55, h: 0.32, fontFace: F, fontSize: 11.5, color: SLATE, align: "right", margin: 0 });
    s.addShape(pres.shapes.RECTANGLE, { x: 8.2, y: y + 0.05, w: t * 0.055, h: 0.22, fill: { color: ACCENT }, line: { type: "none" } });
    s.addText(`${t}%`, { x: 11.75, y: y - 0.02, w: 0.55, h: 0.32, fontFace: F, fontSize: 11.5, color: ACCENT_DK, align: "right", margin: 0 });
  });
  srcLine(s, "Illustrative corpus shares from the lecture");
}

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: effective source count reveals concentration", "With four equal sources, the concentration index is 0.25 and the effective source count is four. When one source contributes ninety-one percent, the effective count approaches one. This is a diagnostic, not proof of independence.");
  box(s, 0.75, 1.65, 5.75, 3.65, "25% · 25% · 25% · 25%", "H = 0.25\nNeff = 4", { titleFs: 24, bodyFs: 20, bodyY: 1.85, align: "center" });
  box(s, 6.85, 1.65, 5.75, 3.65, "91% · 3% · 3% · 3%", "Neff approaches 1", { fill: TINT, line: ACCENT, titleFs: 24, bodyFs: 20, bodyY: 1.85, align: "center" });
}

/* 20 */
{
  const s = slide("LECTURE 3 · COVERAGE", "A language count is not a coverage report", "Cross language with domain, register, origin, and source. The example has Swahili records, but almost no native science and no informal conversation. The next acquisition decision follows from the missing cells, not from the total language count.");
  s.addTable([
    [tableCell("Acquired material", "head"), tableCell("English", "head"), tableCell("Arabic", "head"), tableCell("Swahili", "head")],
    [tableCell("Native news", "strong"), tableCell("20,000"), tableCell("80,000", "accent"), tableCell("12,000", "accent")],
    [tableCell("Native science", "strong"), tableCell("25,000"), tableCell("900"), tableCell("40", "accent")],
    [tableCell("Translated STEM", "strong"), tableCell("0"), tableCell("15,000", "accent"), tableCell("5,000", "accent")],
    [tableCell("Informal conversation", "strong"), tableCell("4,000"), tableCell("0"), tableCell("0", "accent")],
  ], { x: 0.75, y: 1.72, w: 11.8, colW: [5.0, 2.15, 2.15, 2.5], rowH: [0.52, 0.78, 0.78, 0.78, 0.78], fontFace: F, fontSize: 15.5, valign: "middle", margin: 0.1, border: { type: "none" } });
  s.addText("language × domain × register × origin × source", { x: 0.75, y: 5.9, w: 11.8, h: 0.5, fontFace: MONO, fontSize: 17, bold: true, color: ACCENT_DK, align: "center", margin: 0 });
  srcLine(s, "Illustrative acquired-record counts from the lecture");
}

exampleCards("Example: inspect what drives the aggregate", "An apparently frequent topic can be driven by repeated navigation, a copied glossary, a few extremely long documents, or genuine explanatory prose. A corpus audit must let reviewers move from a count back to the supporting records.", [
  ["", "Repeated navigation", "topic words in menus"],
  ["", "Copied glossary", "many pages · one source"],
  ["", "Very long documents", "token share without breadth"],
  ["", "Explanatory prose", "the intended evidence", true],
], "Statistics guide inspection; they do not replace it.");

/* 21 */
{
  const s = slide("LECTURE 3 · ANCESTRY", "Language and origin are relationships", "A final record can be target-language text, translated in one part of its ancestry, and synthetic in another. Count descendant records and independent seed families separately.");
  box(s, 0.8, 1.72, 3.15, 1.25, "English problem", "original seed", { align: "center", titleFs: 18, bodyFs: 12.5, bodyY: 0.72 });
  vArrow(s, 2.38, 3.05, 0.58);
  s.addText("translation", { x: 2.62, y: 3.18, w: 1.45, h: 0.3, fontFace: F, fontSize: 12, color: FAINT, margin: 0 });
  box(s, 0.8, 3.78, 3.15, 1.25, "Swahili problem", "translated descendant", { fill: TINT, line: ACCENT, align: "center", titleFs: 18, bodyFs: 12.5, bodyY: 0.72 });
  arrow(s, 4.1, 4.4, 1.0);
  s.addText("teacher generation", { x: 4.2, y: 4.05, w: 1.65, h: 0.3, fontFace: F, fontSize: 12, color: FAINT, align: "center", margin: 0 });
  box(s, 5.25, 3.78, 3.2, 1.25, "Worked solution", "translated + generated ancestry", { fill: TINT, line: ACCENT, align: "center", titleFs: 18, bodyFs: 12.2, bodyY: 0.72 });
  s.addShape(pres.shapes.LINE, { x: 8.9, y: 1.62, w: 0, h: 4.15, line: { color: HAIR, width: 1 } });
  stat(s, 9.35, 2.08, 2.8, "7", "descendant records", { align: "center", fs: 39 });
  stat(s, 9.35, 4.15, 2.8, "1", "independent seed family", { align: "center", fs: 39, color: SLATE });
}

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: 2,400 records can come from 1,000 ideas", "One thousand seed problems generate four candidates each and retain sixty percent, producing about 2,400 accepted records. The collection still descends from only one thousand independent seed families.");
  const values = [["1,000","seed problems"],["4","candidates each"],["0.60","retained"],["2,400","accepted records"]];
  values.forEach(([v,l],i) => {
    box(s, 0.55 + i * 3.12, 1.85, 2.65, 2.7, v, l, { fill: i === 3 ? TINT : "FFFFFF", line: i === 3 ? ACCENT : HAIR, titleFs: 35, titleColor: ACCENT, bodyFs: 15, bodyY: 1.55, align: "center" });
    if (i < 3) s.addText(i === 2 ? "=" : "×", { x: 3.14 + i * 3.12, y: 2.85, w: 0.4, h: 0.55, fontFace: F, fontSize: 25, bold: true, color: INK, align: "center", margin: 0 });
  });
}

/* 22 */
{
  const s = slide("LECTURE 3 · TEACHER CORPORA", "A teacher model can become a source", "Cosmopedia uses generated educational and long-form text. Nemotron-CC combines curated web material with synthetic rephrasing. Generation produces a corpus; whether a student benefits remains a training and evaluation question.");
  box(s, 0.65, 1.72, 3.65, 3.75, "Cosmopedia", "topics + formats + audiences\n\nmodel-generated educational text", { fill: "FFFFFF", line: HAIR, titleFs: 21, bodyFs: 15, align: "center", bodyY: 1.28 });
  box(s, 4.85, 1.72, 3.65, 3.75, "Nemotron-CC", "curated web + synthetic rephrasing\n\n6.3T released tokens", { fill: TINT, line: ACCENT, titleFs: 21, bodyFs: 15, align: "center", bodyY: 1.28 });
  stat(s, 9.15, 2.25, 3.0, "1.9T", "reported synthetic tokens", { align: "center", fs: 40 });
  srcLine(s, "Cosmopedia (Hugging Face, 2024) · Nemotron-CC (Su et al., 2025) · NVIDIA release description");
}

exampleCards("Example: one worked solution, three training roles", "A worked solution can be serialized as ordinary continuation text, used as a supervised target, or selected as teacher behavior for distillation. The format of the generated record does not determine the training objective.", [
  ["CONTINUATION", "Pretraining text", "prompt + solution\nordinary next-token loss"],
  ["LABELED TARGET", "Supervised fine-tuning", "prompt → worked solution\ndesired response behavior"],
  ["TEACHER BEHAVIOR", "Distillation", "selected trajectory\npossibly soft targets", true],
], "Generation format does not determine the training objective.");

/* NEW · SOFT TARGETS */
{
  const s = slide("LECTURE 3 · DISTILLATION", "One token hides the alternatives", "A hard target says only which token occurred. A teacher distribution supplies a dense correction over alternatives and can be more sample-efficient, though producing and storing it is costly and teacher errors transfer.");
  box(s, 0.7, 1.55, 5.65, 3.75, "HARD TOKEN", "The capital of France is Paris", { fill: "FFFFFF", line: HAIR, titleFs: 14, bodyFs: 17, bodyY: 0.62 });
  box(s, 6.95, 1.55, 5.65, 3.75, "TEACHER DISTRIBUTION", "The capital of France is …", { fill: TINT, line: ACCENT, titleFs: 14, bodyFs: 17, bodyY: 0.62 });
  [["Paris",1.0],["Lyon",0],["France",0]].forEach(([label,p],i) => {
    const y = 2.65 + i * 0.7;
    s.addShape(pres.shapes.RECTANGLE, { x: 1.0, y, w: 4.9, h: 0.42, fill: { color: CODE_BG }, line: { type: "none" } });
    if (p) s.addShape(pres.shapes.RECTANGLE, { x: 1.15, y: y + 0.11, w: 3.65, h: 0.2, fill: { color: "DCD4FB" }, line: { type: "none" } });
    s.addText(`${label}   ${Number(p).toFixed(2)}`, { x: 4.55, y: y + 0.06, w: 1.15, h: 0.3, fontFace: F, fontSize: 10.5, color: SLATE, align: "right", margin: 0 });
  });
  [["Paris",.62],["Lyon",.08],["France",.07]].forEach(([label,p],i) => {
    const y = 2.65 + i * 0.7;
    s.addShape(pres.shapes.RECTANGLE, { x: 7.25, y, w: 4.9, h: 0.42, fill: { color: "F8F8FA" }, line: { type: "none" } });
    s.addShape(pres.shapes.RECTANGLE, { x: 7.4, y: y + 0.11, w: 3.65 * Number(p), h: 0.2, fill: { color: "DCD4FB" }, line: { type: "none" } });
    s.addText(`${label}   ${Number(p).toFixed(2)}`, { x: 10.8, y: y + 0.06, w: 1.15, h: 0.3, fontFace: F, fontSize: 10.5, color: SLATE, align: "right", margin: 0 });
  });
  s.addText("L = (1 − λ)Lhard + λLKD", { x: 3.4, y: 5.62, w: 6.5, h: 0.52, fontFace: MONO, fontSize: 20, bold: true, color: ACCENT_DK, align: "center", margin: 0 });
  srcLine(s, "Hinton et al., 2015 — Distilling the Knowledge in a Neural Network");
}

/* 23 */
{
  const s = slide("LECTURE 3 · DISTILLATION DATA", "Sequences and probabilities require different artifacts", "Sequence distillation stores teacher outputs or trajectories. Token-probability distillation requires distributions or an approximation, token IDs, vocabulary identity, and alignment. Sampled text cannot recover the teacher's probabilities over alternatives.");
  box(s, 0.7, 1.72, 5.65, 3.85, "Sequence distillation", "prompt\nteacher response or trajectory\nselection + verifier evidence", { fill: "FFFFFF", line: HAIR, titleFs: 21, bodyFs: 16, bodyY: 1.25 });
  box(s, 6.95, 1.72, 5.65, 3.85, "Token-probability distillation", "teacher distributions\ntoken IDs + vocabulary identity\nteacher–student alignment", { fill: TINT, line: ACCENT, titleFs: 21, bodyFs: 16, bodyY: 1.25 });
}

exampleCards("Example: direct pretraining remains the baseline", "When the original corpus is available and affordable, direct pretraining is a strong baseline. Distillation can compress or reshape supervision through soft alternatives, targeted examples, and teacher-selected sequences.", [
  ["DIRECT PRETRAINING", "Replay the original corpus", "raw one-hot targets\nsame student compute budget"],
  ["DISTILLATION", "Compress or reshape supervision", "soft alternatives\ntargeted explanations\nteacher-selected sequences", true],
], "Compare both under the same student architecture and compute budget.");

exampleCards("Example: an API teacher exposes only part of the artifact", "A closed API commonly exposes sampled completions and perhaps limited top-token log probabilities. Full logits, complete vocabulary mapping, stable tokenizer identity, and an immutable checkpoint revision are often unavailable.", [
  ["COMMONLY AVAILABLE", "Sequence-level evidence", "sampled completion\nlimited top-token log probabilities\nprovider model ID"],
  ["OFTEN UNAVAILABLE", "Full probability artifact", "full logits\ncomplete vocabulary mapping\nstable tokenizer + checkpoint", true],
], "Sampled text cannot reconstruct the teacher's full distribution.");

/* 24 */
{
  const s = slide("LECTURE 3 · GENERATED RECEIPTS", "Keep the input, output, attempts, and review", "A generated record needs its parent IDs, prompt template, teacher run, decoding configuration, raw response, and typed review evidence. Failed and repaired attempts remain part of the acquisition history.");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.65, y: 1.55, w: 7.05, h: 5.35, rectRadius: 0.08, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
  s.addText([
    { text: '{ "record_id": "response-0042",', options: { breakLine: true } },
    { text: '  "parent_ids": ["seed-0007"],', options: { breakLine: true } },
    { text: '  "teacher_run": "teacher-run-017",', options: { breakLine: true, color: ACCENT_DK, bold: true } },
    { text: '  "request": {', options: { breakLine: true } },
    { text: '    "prompt": "Solve 3x + 5 = 20.",', options: { breakLine: true } },
    { text: '    "temperature": 0.7 },', options: { breakLine: true } },
    { text: '  "response": "... x = 5",', options: { breakLine: true } },
    { text: '  "review": { "status": "accepted",', options: { breakLine: true } },
    { text: '              "verifier": "equation-check-v1" }', options: { breakLine: true, color: TEAL, bold: true } },
    { text: '}', options: {} },
  ], { x: 0.98, y: 1.9, w: 6.4, h: 4.65, fontFace: MONO, fontSize: 13.5, color: SLATE, margin: 0, lineSpacingMultiple: 1.24 });
  const req = ["model / provider version", "prompt-template version", "tokenizer if exposed", "decoding settings", "request date + terms", "failed · truncated · repaired"];
  s.addText("TEACHER-RUN RECORD", { x: 8.15, y: 1.72, w: 4.5, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 2, margin: 0 });
  req.forEach((t, i) => {
    s.addText("•", { x: 8.18, y: 2.3 + i * 0.63, w: 0.25, h: 0.32, fontFace: F, fontSize: 17, color: ACCENT, margin: 0 });
    s.addText(t, { x: 8.5, y: 2.31 + i * 0.63, w: 4.0, h: 0.34, fontFace: F, fontSize: 14, color: i === 5 ? ACCENT_DK : INK, bold: i === 5, margin: 0 });
  });
}

exampleCards("Example: a verifier checks one claim—not all quality", "The equation checker confirms that x equals five satisfies the equation. It does not establish that every reasoning step is valid, that the wording is pedagogically good, or that the teacher's own training provenance is known.", [
  ["CHECKED", "3 × 5 + 5 = 20", "final value satisfies the equation", true],
  ["NOT ESTABLISHED", "Broader quality", "every reasoning step\npedagogical quality\nteacher training provenance"],
], "Store typed review evidence—not quality=true.");

/* 25 */
{
  const s = slide("LECTURE 3 · PROVENANCE", "A source string cannot show propagation", "A source can produce translations, teacher solutions, admitted records, packed shards, and checkpoints. A graph records those dependencies; an edge records dependency, not correctness.");
  const nodes = [
    [0.65, 1.65, 2.45, "source problem", "seed_2917"],
    [3.55, 1.65, 2.55, "translation", "sw_v2"],
    [3.55, 3.55, 2.55, "teacher solution", "solution_3"],
    [6.55, 2.6, 2.35, "admitted records", "921a · b817"],
    [9.35, 2.6, 1.65, "shard", "0042"],
    [11.45, 2.6, 1.3, "run", "step 18k"],
  ];
  nodes.forEach(([x, y, w, h, b], i) => box(s, x, y, w, 1.15, h, b, { fill: i >= 3 ? TINT : "FFFFFF", line: i >= 3 ? ACCENT : HAIR, titleFs: w < 1.7 ? 13 : 15, bodyFs: 11.5, align: "center", bodyY: 0.68, titleH: 0.3 }));
  arrow(s, 3.15, 2.22, 0.34);
  s.addShape(pres.shapes.LINE, { x: 1.88, y: 2.82, w: 0, h: 1.3, line: { color: ACCENT, width: 1.5 } });
  s.addShape(pres.shapes.LINE, { x: 1.88, y: 4.12, w: 1.6, h: 0, line: { color: ACCENT, width: 1.5, endArrowType: "triangle" } });
  arrow(s, 6.17, 2.22, 0.32);
  arrow(s, 6.17, 4.12, 0.32);
  arrow(s, 8.95, 3.17, 0.34);
  arrow(s, 11.05, 3.17, 0.34);
  s.addText("record → derivative → shard → run", { x: 3.55, y: 5.45, w: 5.35, h: 0.55, fontFace: MONO, fontSize: 18, bold: true, color: ACCENT_DK, align: "center", margin: 0 });
}

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: store the graph as edge records", "A tabular edge store can represent the same provenance graph. Each row names a parent, child, and relationship; transformation runs separately identify tools, configuration, outputs, and status.");
  s.addTable([
    [tableCell("parent_id", "head"), tableCell("child_id", "head"), tableCell("relation", "head")],
    [tableCell("source_problem_2917", "strong"), tableCell("sw_translation_v2"), tableCell("translated_to", "accent")],
    [tableCell("sw_translation_v2", "strong"), tableCell("record_921a"), tableCell("admitted_as", "accent")],
    [tableCell("source_problem_2917", "strong"), tableCell("teacher_solution_3"), tableCell("generated_from", "accent")],
    [tableCell("teacher_solution_3", "strong"), tableCell("record_b817"), tableCell("admitted_as", "accent")],
    [tableCell("record_921a · record_b817", "strong"), tableCell("shard_0042"), tableCell("packed_into", "accent")],
    [tableCell("shard_0042", "strong"), tableCell("checkpoint_step_18000"), tableCell("consumed_by", "accent")],
  ], { x: 0.55, y: 1.48, w: 12.2, colW: [4.45,4.25,3.5], rowH: [0.52,0.67,0.67,0.67,0.67,0.67,0.67], fontFace: MONO, fontSize: 12.5, valign: "middle", margin: 0.08, border: { type: "none" } });
}

/* NEW · PROTECTED FAMILIES */
{
  const s = slide("LECTURE 3 · EVALUATION BOUNDARIES", "Reserve evaluation at the family level", "When a source problem is protected, its translations, generated solutions, repaired versions, and packed records should stay outside training. Traversal finds known descendants, not unknown mirrors or unrecorded paraphrases.");
  box(s, 0.7, 1.7, 2.9, 1.7, "PROTECTED SEED", "problem_2917", { fill: TINT, line: ACCENT, titleFs: 14, bodyFs: 16, bodyY: 0.95, align: "center" });
  arrow(s, 3.8, 2.55, 0.45);
  [["translation",4.55,1.7],["teacher solution",8.45,1.7],["repaired version",4.55,3.15],["packed record",8.45,3.15]].forEach(([t,x,y]) => box(s, x, y, 3.45, 1.0, t, "", { fill: "FFFFFF", line: HAIR, titleFs: 14.5, align: "center" }));
  s.addText("A = S ∪ Descendants(S)", { x: 3.4, y: 4.72, w: 6.5, h: 0.55, fontFace: MONO, fontSize: 20, bold: true, color: ACCENT_DK, align: "center", margin: 0 });
}

/* NEW · WITHDRAWAL */
{
  const s = slide("LECTURE 3 · WITHDRAWAL", "Withdrawal publishes a new inventory", "Withdrawal is operational: mark affected sources, traverse known descendants, block them from new builds, rebuild shards, publish a superseding inventory, and identify runs that consumed the affected shards. Removing files does not reverse completed gradient updates.");
  const steps = ["mark sources","traverse descendants","block new builds","rebuild shards","supersede inventory","identify affected runs"];
  steps.forEach((t,i) => {
    const x = 0.6 + i * 2.05;
    box(s, x, 2.0, 1.75, 2.0, String(i+1).padStart(2,"0"), t, { fill: "FFFFFF", line: HAIR, titleFs: 13, bodyFs: 14, bodyY: 0.9, align: "center" });
    if (i < 5) arrow(s, x + 1.79, 3.0, 0.2);
  });
}

/* 26 */
{
  const s = slide("LECTURE 3 · RIGHTS", "Permission belongs to an artifact and a use", "Access, storage, transformation, training, text redistribution, and model release are separate decisions. A compilation license may differ from rights in the underlying records, and generated derivatives retain relevant dependencies.");
  const qs = [
    ["Access", "Can we retrieve it?"], ["Store", "Can we retain a copy?"],
    ["Transform", "Can we create derivatives?"], ["Train", "Can it enter optimization?"],
    ["Redistribute", "Can we release the text?"], ["Release model", "Can we publish the result?"],
  ];
  qs.forEach(([h, b], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    box(s, 0.65 + col * 4.16, 1.8 + row * 2.0, 3.75, 1.55, h, b, { fill: (i === 3 || i === 4) ? TINT : "FFFFFF", line: (i === 3 || i === 4) ? ACCENT : HAIR, titleFs: 17, bodyFs: 13.5, bodyY: 0.82, align: "center" });
  });
  srcLine(s, "Gebru et al., 2021 — Datasheets for Datasets");
}

codeExample("Example: preserve the reviewed rights decision", "Rights evidence belongs to a specific artifact and set of reviewed uses. Preserve the notice version, review date, decision per use, and conditions rather than reducing the result to a single licensed boolean.", [
  '{',
  '  "artifact": "source-release-2026-09",',
  '  "notice_version": "2026-09-03",',
  '  "reviewed_uses": {',
  '    "internal_analysis": "approved",',
  '    "training": "approved",',
  '    "text_redistribution": "restricted"',
  '  },',
  '  "review_date": "2026-09-18",',
  '  "conditions": ["preserve attribution"]',
  '}',
].join("\n"), ["artifact identity", "notice version", "decision per use", "review date", "conditions"], null, "Gebru et al., 2021 — Datasheets for Datasets");

/* NEW · ACQUISITION DOSSIER */
{
  const s = slide("LECTURE 3 · DOSSIER", "The deliverable is an acquisition dossier", "A small auditable project separates source specifications, discovery, frozen plans, content-addressed objects, receipts, attempts, provenance, audits, and locks. Another engineer should be able to reconstruct both the intended population and the exact result.");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 1.55, w: 5.1, h: 4.8, rectRadius: 0.07, fill: { color: CODE_BG }, line: { color: HAIR, width: 1 } });
  s.addText("corpus_project/\n├── source_specs/\n├── discovery/\n├── plans/\n├── objects/sha256/\n├── receipts/\n├── attempts/\n├── provenance/\n├── audits/\n└── locks/", { x: 1.0, y: 1.82, w: 4.5, h: 4.1, fontFace: MONO, fontSize: 14.5, color: INK, margin: 0, breakLine: false, lineSpacingMultiple: 1.18 });
  s.addText("ANOTHER ENGINEER CAN ANSWER", { x: 6.35, y: 1.65, w: 5.9, h: 0.35, fontFace: F, fontSize: 12, bold: true, color: ACCENT, charSpacing: 1.8, margin: 0 });
  ["What population was sought?","What was the actual frame?","Which attempts failed?","Which bytes were committed?","Which records share ancestry?","Which limits remain visible?"].forEach((t,i) => {
    s.addText("✓", { x: 6.4, y: 2.2 + i * 0.63, w: 0.35, h: 0.34, fontFace: F, fontSize: 15, bold: true, color: ACCENT, margin: 0 });
    s.addText(t, { x: 6.8, y: 2.19 + i * 0.63, w: 5.25, h: 0.38, fontFace: F, fontSize: 14.5, color: INK, margin: 0 });
    s.addShape(pres.shapes.LINE, { x: 6.8, y: 2.65 + i * 0.63, w: 5.25, h: 0, line: { color: HAIR, width: 0.75 } });
  });
}

/* 27 */
{
  const s = slide("LECTURE 3 · PRACTICAL", "Execute somebody else's acquisition plan", "Students exchange specifications before implementation. The partner's questions reveal hidden assumptions; the fixture and failure tests then reveal hidden state in the system. The final withdrawal drill checks whether provenance is operational.");
  const steps = [
    ["01", "Specify", "population · frame · stop rule"],
    ["02", "Swap", "surface hidden assumptions"],
    ["03", "Acquire", "fixture · attempts · receipts"],
    ["04", "Break", "interrupt · corrupt · retry"],
    ["05", "Audit", "weights · coverage · examples"],
    ["06", "Withdraw", "traverse known descendants"],
  ];
  steps.forEach(([n, h, b], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.65 + col * 4.16, y = 1.72 + row * 2.15;
    s.addText(n, { x, y, w: 0.62, h: 0.45, fontFace: F, fontSize: 18, bold: true, color: ACCENT, margin: 0 });
    s.addText(h, { x: x + 0.72, y, w: 2.9, h: 0.42, fontFace: F, fontSize: 18, bold: true, color: INK, margin: 0 });
    s.addText(b, { x: x + 0.72, y: y + 0.62, w: 2.9, h: 0.58, fontFace: F, fontSize: 13.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.1 });
    if (row === 0) s.addShape(pres.shapes.LINE, { x: x + 0.72, y: y + 1.62, w: 2.9, h: 0, line: { color: HAIR, width: 0.75 } });
  });
}

exampleList("Example: swap plans and surface hidden state", "A partner should be able to implement the acquisition specification without oral explanation. Every blocking question reveals state that existed only in the author's head.", [
  ["01", "Which exact domains are included?"],
  ["02", "Does a corrected translation replace or version the row?"],
  ["03", "Do redirects count as success?"],
  ["04", "What happens when a planned file is missing?"],
  ["05", "Is the record limit global or per source?"],
], "Amend the specification and preserve its change history.");

exampleCards("Example: break the pipeline on purpose", "Failure behavior is part of the acquisition contract. Interrupt before commit, corrupt an object after hashing, retry the immutable plan, and provide conflicting bytes for one immutable identity.", [
  ["01", "Interrupt", "before object commitment"],
  ["02", "Corrupt", "stored object after hashing"],
  ["03", "Retry", "same immutable plan"],
  ["04", "Conflict", "different bytes · same identity", true],
], "For every test, name the invariant and expected state.");

{
  const s = slide("LECTURE 3 · EXAMPLE", "Example: a coverage audit reports more than totals", "A complete audit reports language and variety, source and domain, register, origin, missing metadata, failures, document and token shares, concentration, and contextual examples. It also names the sample, frame, weights, and population described.");
  ["language + variety","source + domain","register","origin","missing metadata","acquisition failures","document shares","token shares","concentration","five contextual inspections"].forEach((t,i) => chip(s, t, 0.65 + (i % 5) * 2.45, 1.72 + Math.floor(i / 5) * 1.55, 2.15, { h: 1.0, fs: 12.5, fill: i === 9 ? TINT : "F6F7F9", line: { color: i === 9 ? ACCENT : HAIR, width: 1 } }));
}

/* 28 */
{
  const s = slide("LECTURE 3 · CLOSING", "What to remember", "The corpus is a versioned argument about population, membership, bytes, and ancestry. If a team cannot reconstruct what was sought, obtained, excluded, and transformed, it has data files but not an auditable corpus.");
  const items = [
    "Population ≠ frame ≠ inventory", "Collect ≠ audit ≠ train",
    "Freeze membership before transfer", "Failures are part of the result",
    "A hash identifies bytes", "Documents and tokens differ",
    "Count records and source families", "Provenance is a graph",
  ];
  items.forEach((t, i) => {
    const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4;
    const x = 0.55 + col * 6.4, y = 1.85 + row * 1.16;
    s.addText(String(i + 1).padStart(2, "0"), { x, y, w: 0.65, h: 0.45, fontFace: F, fontSize: 18, bold: true, color: ACCENT, margin: 0 });
    s.addText(t, { x: x + 0.75, y: y + 0.02, w: 5.5, h: 0.5, fontFace: F, fontSize: 16, color: INK, margin: 0 });
  });
}

pres.writeFile({ fileName: "/home/aayrapetyan/data4ai/presentations/lecture-3-corpus-design-acquisition-provenance.pptx" }).then(() => console.log("written"));

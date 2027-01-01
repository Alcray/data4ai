import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
async function deckFor(number) {
  const { outputText } = ts.transpileModule(read("app/future-decks/lecture-" + number + ".ts"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return (await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"))).default;
}

for (const number of [8, 9]) {
  test("Lecture " + number + ": sections and slide destinations resolve in the chapter", async () => {
    const deck = await deckFor(number);
    const chapter = read("content/lectures/lecture-" + number + ".qmd");
    const generated = read("app/generated/lecture-" + number + ".ts");
    const html = JSON.parse(generated.match(/export const \w+ = (.*);/)[1]);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    const parts = [...chapter.matchAll(/^## (Part [IVX]+ — .+?) \{#([^}]+)\}/gm)];
    const dividers = deck.slides.filter(slide => slide.kind === "divider");
    const presentedParts = number === 9 ? parts.slice(0, 4) : parts;
    assert.equal(dividers.length, presentedParts.length);
    assert.equal(dividers.length, number === 8 ? 3 : 4);
    assert.deepEqual(dividers.map(slide => slide.textAnchor), presentedParts.map(match => match[2]));
    if (number === 9) {
      assert.ok(parts.some(match => match[2] === "graders-diagnosis"), "Keep Part 5 in the written lecture");
      assert.ok(!deck.slides.some(slide => /^(?:1[3-7]\.|Part V)/.test(slide.section)), "Part 5 stays out of the presentation");
    }
    for (const slide of deck.slides) {
      assert.equal(ids.filter(id => id === slide.textAnchor).length, 1, slide.title);
      assert.equal(slide.subtitle, undefined);
    }
    if (number === 9) assert.ok(html.includes("lecture-9/evaluation_lab.py"));
    else {
      assert.doesNotMatch(chapter, /training_lab\.py|SO-?101|lerobot|pip install|uv run/i,
        "The robot training practical stays outside Lecture 8");
      for (const topic of ["ACT", "π0", "Mk1.5", "Isaac 0.5", "Fine-tuning"])
        assert.ok(chapter.includes(topic), "Robotics topic: " + topic);
    }
  });

  test("Lecture " + number + ": every formula has definitions and no worked example", async () => {
    const deck = await deckFor(number);
    const formulas = deck.slides.filter(slide => slide.kind === "formula");
    const generated = read("app/generated/lecture-" + number + ".ts");
    const html = JSON.parse(generated.match(/export const \w+ = (.*);/)[1]);
    assert.ok(formulas.length > 0);
    for (const slide of formulas) {
      assert.equal(slide.formulaLayout, "legend", slide.title);
      assert.deepEqual(slide.headers, ["Term", "Meaning"], slide.title);
      assert.ok(slide.rows.length >= 2 && slide.rows.length <= 6, slide.title);
      assert.ok(slide.rows.every(row => row.every(cell => cell.trim().length > 0)));
      assert.ok(slide.formulaExplanation, slide.title);
      assert.equal(slide.items, undefined, "Keep worked steps on separate slides");
      assert.doesNotMatch(slide.title + slide.formula,
        /example|constructed|\d+\.\d{2,}/i, slide.title);
      assert.doesNotMatch(slide.source.label, /constructed example/i, slide.title);
      assert.ok(slide.formulaAnchor, slide.title);
      const mathBlock = html.match(new RegExp('<div id="' + slide.formulaAnchor + '"[^>]*>([\\s\\S]*?)</div>'));
      assert.ok(mathBlock, slide.title + ": formula anchor resolves");
      assert.match(mathBlock[1], /<math\b/, slide.title + ": native math exists");
    }
    assert.ok(deck.slides.some(slide => slide.source?.label.includes("Constructed example")
      && slide.kind !== "formula"));
  });
}

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const renderer = read("app/FutureLecturePresentation.tsx");

test("Presentation title pages have no subtitle element or tagline metadata", () => {
  assert.doesNotMatch(renderer, /future-subtitle|deck\.subtitle/);
  assert.doesNotMatch(read("app/FutureLecturePresentation.css"), /future-subtitle/);
  for (let number = 4; number <= 16; number++) {
    assert.doesNotMatch(read(`app/future-decks/lecture-${number}.ts`), /^\s*subtitle:/m);
  }
  for (const file of ["Lecture1Presentation.tsx", "Lecture2Presentation.tsx", "Lecture3Presentation.tsx"]) {
    assert.doesNotMatch(read("app/" + file), /className="[^"]*subtitle/);
  }
});

test("Lecture 4's outline slide is removed while its part dividers and text links remain", () => {
  assert.doesNotMatch(renderer, /future-slide-outline|From acquired objects to an audited corpus|outlineTextAnchor/);
  assert.match(renderer, /className="lecture-presentation-slide future-slide future-slide-part"/);
  assert.match(renderer, /data-text-anchor=\{deck\.number === 4 \? part\.id : undefined\}/);
  assert.match(renderer, /onGoToText=\{openText\}/);
});

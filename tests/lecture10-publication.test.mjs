import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const load = async path => import('data:text/javascript;base64,' + Buffer.from(ts.transpileModule(read(path), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText).toString('base64'));
const { default: deck } = await load('app/future-decks/lecture-11.ts');
const { lecture11Html: html } = await load('app/generated/lecture-11.ts');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);

test('Every Lecture 10 slide links to a unique rendered chapter passage', () => {
  for (const slide of [deck, ...deck.slides]) {
    assert.ok(slide.textAnchor, slide.title);
    assert.equal(ids.filter(id => id === slide.textAnchor).length, 1, slide.title);
  }
});

test('Lecture 10 formulas resolve to native math with term legends', () => {
  for (const slide of deck.slides.filter(slide => slide.kind === 'formula')) {
    assert.equal(ids.filter(id => id === slide.formulaAnchor).length, 1, slide.title);
    const block = html.split(`id="${slide.formulaAnchor}"`)[1].split('</div>')[0];
    assert.match(block, /<math/);
    assert.ok(slide.rows.length >= 4, slide.title);
    assert.ok(slide.formulaExplanation, slide.title);
    assert.equal(slide.items, undefined);
  }
});

test('Lecture 10 figures are available and shared with the chapter', () => {
  for (const slide of deck.slides.filter(slide => slide.kind === 'image')) {
    assert.ok(existsSync(new URL('../public/' + slide.image.src, import.meta.url)), slide.image.src);
    assert.ok(html.includes(slide.image.src), slide.image.src);
    assert.ok(slide.image.alt);
  }
});

test('Published Lecture 10 retains the reviewed 24-slide scope and three parts', () => {
  assert.equal(deck.number, 11);
  assert.equal(deck.slides.length + 1, 24);
  assert.deepEqual(deck.slides.filter(slide => slide.kind === 'divider').map(slide => slide.title), [
    'Part 1 — Preference data', 'Part 2 — Reward models', 'Part 3 — Policy optimization',
  ]);
  assert.ok(!deck.slides.some(slide => slide.title === 'How PPO and DPO use the same preference'));
  assert.doesNotMatch(read('content/lectures/lecture-11.qmd').split('\n')[1], /draft/i);
});

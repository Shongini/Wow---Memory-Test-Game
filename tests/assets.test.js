const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const logic = require('../js/game-logic');
test('24 cards, 12 original asset pairs', () => {
  const deck = logic.createDeck();
  assert.equal(deck.length, 24);
  assert.equal(new Set(deck).size, 12);
  for (const card of new Set(deck)) {
    assert.equal(deck.filter(item => item === card).length, 2);
    assert.match(fs.readFileSync(path.join(__dirname, '../assets', card), 'utf8'), /<svg/);
  }
  assert.ok(fs.existsSync(path.join(__dirname, '../assets/back.svg')));
});
test('all classic layouts contain only known assets', () => {
  for (const deck of logic.LEGACY_LAYOUTS) {
    assert.ok(logic.isValidDeck(deck));
    for (const file of deck) assert.ok(logic.SYMBOLS.some(symbol => symbol.file === file));
  }
});

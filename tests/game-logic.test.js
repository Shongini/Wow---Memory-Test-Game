const {
  SYMBOLS,
  createDeck,
  cardsMatch,
  formatTime,
  isValidDeck
} = require("../js/game-logic");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function testShuffleCreatesValidDeck() {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const deck = createDeck("shuffle", () => Math.random());
    assert(isValidDeck(deck), "Shuffled deck must contain 12 pairs.");
  }
}

function testLegacyLayoutsAreValid() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const deck = createDeck("legacy", () => attempt / 50);
    assert(isValidDeck(deck), `Legacy layout ${attempt} must contain 12 pairs.`);
  }
}

function testCardsMatch() {
  assert(cardsMatch("crown.svg", "crown.svg"), "Identical cards should match.");
  assert(!cardsMatch("crown.svg", "leaf.svg"), "Different cards should not match.");
}

function testFormatTime() {
  assert(formatTime(0) === "00:00", "Zero seconds should format to 00:00.");
  assert(formatTime(65) === "01:05", "65 seconds should format to 01:05.");
}

const tests = [
  ["shuffle creates valid deck", testShuffleCreatesValidDeck],
  ["legacy layouts are valid", testLegacyLayoutsAreValid],
  ["cards match helper", testCardsMatch],
  ["time formatting", testFormatTime]
];

let passed = 0;

for (const [name, run] of tests) {
  run();
  passed += 1;
  console.log(`PASS: ${name}`);
}

console.log(`\n${passed}/${tests.length} tests passed.`);

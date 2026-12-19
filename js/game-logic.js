const SYMBOLS = [
  { id: "flame", file: "flame.svg", label: "Flame" },
  { id: "crystal", file: "crystal.svg", label: "Crystal" },
  { id: "shield", file: "shield.svg", label: "Shield" },
  { id: "moon", file: "moon.svg", label: "Moon" },
  { id: "sun", file: "sun.svg", label: "Sun" },
  { id: "leaf", file: "leaf.svg", label: "Leaf" },
  { id: "lightning", file: "lightning.svg", label: "Lightning" },
  { id: "mountain", file: "mountain.svg", label: "Mountain" },
  { id: "star", file: "star.svg", label: "Star" },
  { id: "compass", file: "compass.svg", label: "Compass" },
  { id: "wave", file: "wave.svg", label: "Wave" },
  { id: "crown", file: "crown.svg", label: "Crown" }
];

const LEGACY_LAYOUTS = [
  ["crystal.svg", "shield.svg", "mountain.svg", "flame.svg", "leaf.svg", "lightning.svg", "moon.svg", "sun.svg", "star.svg", "crown.svg", "flame.svg", "crystal.svg", "compass.svg", "wave.svg", "shield.svg", "moon.svg", "leaf.svg", "sun.svg", "star.svg", "compass.svg", "wave.svg", "crown.svg", "mountain.svg", "lightning.svg"],
  ["mountain.svg", "shield.svg", "sun.svg", "moon.svg", "lightning.svg", "star.svg", "compass.svg", "leaf.svg", "crystal.svg", "crown.svg", "wave.svg", "flame.svg", "lightning.svg", "flame.svg", "sun.svg", "shield.svg", "crystal.svg", "leaf.svg", "moon.svg", "compass.svg", "mountain.svg", "star.svg", "crown.svg", "wave.svg"],
  ["crystal.svg", "shield.svg", "moon.svg", "wave.svg", "leaf.svg", "mountain.svg", "star.svg", "lightning.svg", "compass.svg", "flame.svg", "crown.svg", "sun.svg", "crown.svg", "mountain.svg", "crystal.svg", "shield.svg", "sun.svg", "lightning.svg", "flame.svg", "star.svg", "compass.svg", "leaf.svg", "moon.svg", "wave.svg"],
  ["flame.svg", "crystal.svg", "shield.svg", "moon.svg", "sun.svg", "leaf.svg", "lightning.svg", "mountain.svg", "star.svg", "compass.svg", "wave.svg", "crown.svg", "flame.svg", "crystal.svg", "shield.svg", "moon.svg", "sun.svg", "leaf.svg", "lightning.svg", "mountain.svg", "star.svg", "compass.svg", "wave.svg", "crown.svg"],
  ["flame.svg", "moon.svg", "crystal.svg", "sun.svg", "leaf.svg", "lightning.svg", "mountain.svg", "star.svg", "compass.svg", "shield.svg", "wave.svg", "crown.svg", "crystal.svg", "flame.svg", "shield.svg", "moon.svg", "sun.svg", "leaf.svg", "lightning.svg", "mountain.svg", "star.svg", "compass.svg", "wave.svg", "crown.svg"],
  ["leaf.svg", "flame.svg", "shield.svg", "moon.svg", "sun.svg", "lightning.svg", "mountain.svg", "crystal.svg", "compass.svg", "wave.svg", "crown.svg", "star.svg", "mountain.svg", "star.svg", "shield.svg", "sun.svg", "moon.svg", "lightning.svg", "compass.svg", "wave.svg", "leaf.svg", "crystal.svg", "crown.svg", "flame.svg"],
  ["flame.svg", "wave.svg", "shield.svg", "lightning.svg", "moon.svg", "sun.svg", "mountain.svg", "star.svg", "crystal.svg", "leaf.svg", "compass.svg", "crown.svg", "flame.svg", "crystal.svg", "shield.svg", "moon.svg", "sun.svg", "leaf.svg", "lightning.svg", "mountain.svg", "star.svg", "compass.svg", "wave.svg", "crown.svg"],
  ["compass.svg", "sun.svg", "crystal.svg", "moon.svg", "leaf.svg", "lightning.svg", "mountain.svg", "flame.svg", "wave.svg", "crown.svg", "shield.svg", "star.svg", "mountain.svg", "shield.svg", "sun.svg", "moon.svg", "lightning.svg", "star.svg", "compass.svg", "leaf.svg", "crystal.svg", "crown.svg", "wave.svg", "flame.svg"],
  ["crown.svg", "mountain.svg", "crystal.svg", "shield.svg", "sun.svg", "lightning.svg", "flame.svg", "star.svg", "compass.svg", "leaf.svg", "moon.svg", "wave.svg", "flame.svg", "moon.svg", "crystal.svg", "sun.svg", "leaf.svg", "lightning.svg", "mountain.svg", "star.svg", "compass.svg", "shield.svg", "wave.svg", "crown.svg"],
  ["lightning.svg", "flame.svg", "shield.svg", "crystal.svg", "leaf.svg", "moon.svg", "sun.svg", "compass.svg", "mountain.svg", "star.svg", "crown.svg", "wave.svg", "moon.svg", "flame.svg", "crystal.svg", "shield.svg", "star.svg", "sun.svg", "leaf.svg", "lightning.svg", "mountain.svg", "compass.svg", "wave.svg", "crown.svg"],
  ["shield.svg", "wave.svg", "lightning.svg", "flame.svg", "crystal.svg", "crystal.svg", "star.svg", "moon.svg", "mountain.svg", "flame.svg", "sun.svg", "leaf.svg", "compass.svg", "sun.svg", "leaf.svg", "crown.svg", "mountain.svg", "star.svg", "crown.svg", "moon.svg", "compass.svg", "shield.svg", "lightning.svg", "wave.svg"]
];

function shuffleArray(items, randomFn = Math.random) {
  const deck = [...items];

  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(randomFn() * (index + 1));
    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
  }

  return deck;
}

function createShuffledDeck(randomFn = Math.random) {
  const cards = SYMBOLS.flatMap((symbol) => [symbol.file, symbol.file]);
  return shuffleArray(cards, randomFn);
}

function pickLegacyLayout(randomFn = Math.random) {
  const index = Math.floor(randomFn() * LEGACY_LAYOUTS.length);
  return [...LEGACY_LAYOUTS[index]];
}

function createDeck(mode = "shuffle", randomFn = Math.random) {
  if (mode === "legacy") {
    return pickLegacyLayout(randomFn);
  }

  return createShuffledDeck(randomFn);
}

function isValidDeck(deck) {
  if (!Array.isArray(deck) || deck.length !== 24) {
    return false;
  }

  const counts = {};

  for (const card of deck) {
    counts[card] = (counts[card] || 0) + 1;
  }

  const values = Object.values(counts);
  return values.length === 12 && values.every((count) => count === 2);
}

function cardsMatch(firstCard, secondCard) {
  return firstCard === secondCard;
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SYMBOLS,
    LEGACY_LAYOUTS,
    shuffleArray,
    createShuffledDeck,
    pickLegacyLayout,
    createDeck,
    isValidDeck,
    cardsMatch,
    formatTime
  };
}

if (typeof window !== "undefined") {
  window.GameLogic = {
    SYMBOLS,
    createDeck,
    cardsMatch,
    formatTime
  };
}

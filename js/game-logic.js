const WOW_CLASSES = [
  { id: "demonhunter", file: "demonhunter.jpg", label: "Demon Hunter" },
  { id: "dkej", file: "dkej.jpg", label: "Death Knight" },
  { id: "dudu", file: "dudu.jpg", label: "Druid" },
  { id: "hunter", file: "hunter.jpg", label: "Hunter" },
  { id: "lock", file: "lock.jpg", label: "Warlock" },
  { id: "mag", file: "mag.jpg", label: "Mage" },
  { id: "monk", file: "monk.jpg", label: "Monk" },
  { id: "palek", file: "palek.jpg", label: "Paladin" },
  { id: "prej", file: "prej.jpg", label: "Priest" },
  { id: "rogal", file: "rogal.jpg", label: "Rogue" },
  { id: "szam", file: "szam.jpg", label: "Shaman" },
  { id: "war", file: "war.jpg", label: "Warrior" }
];

const LEGACY_LAYOUTS = [
  ["dkej.jpg", "dudu.jpg", "palek.jpg", "demonhunter.jpg", "mag.jpg", "monk.jpg", "hunter.jpg", "lock.jpg", "prej.jpg", "war.jpg", "demonhunter.jpg", "dkej.jpg", "rogal.jpg", "szam.jpg", "dudu.jpg", "hunter.jpg", "mag.jpg", "lock.jpg", "prej.jpg", "rogal.jpg", "szam.jpg", "war.jpg", "palek.jpg", "monk.jpg"],
  ["palek.jpg", "dudu.jpg", "lock.jpg", "hunter.jpg", "monk.jpg", "prej.jpg", "rogal.jpg", "mag.jpg", "dkej.jpg", "war.jpg", "szam.jpg", "demonhunter.jpg", "monk.jpg", "demonhunter.jpg", "lock.jpg", "dudu.jpg", "dkej.jpg", "mag.jpg", "hunter.jpg", "rogal.jpg", "palek.jpg", "prej.jpg", "war.jpg", "szam.jpg"],
  ["dkej.jpg", "dudu.jpg", "hunter.jpg", "szam.jpg", "mag.jpg", "palek.jpg", "prej.jpg", "monk.jpg", "rogal.jpg", "demonhunter.jpg", "war.jpg", "lock.jpg", "war.jpg", "palek.jpg", "dkej.jpg", "dudu.jpg", "lock.jpg", "monk.jpg", "demonhunter.jpg", "prej.jpg", "rogal.jpg", "mag.jpg", "hunter.jpg", "szam.jpg"],
  ["demonhunter.jpg", "dkej.jpg", "dudu.jpg", "hunter.jpg", "lock.jpg", "mag.jpg", "monk.jpg", "palek.jpg", "prej.jpg", "rogal.jpg", "szam.jpg", "war.jpg", "demonhunter.jpg", "dkej.jpg", "dudu.jpg", "hunter.jpg", "lock.jpg", "mag.jpg", "monk.jpg", "palek.jpg", "prej.jpg", "rogal.jpg", "szam.jpg", "war.jpg"],
  ["demonhunter.jpg", "hunter.jpg", "dkej.jpg", "lock.jpg", "mag.jpg", "monk.jpg", "palek.jpg", "prej.jpg", "rogal.jpg", "dudu.jpg", "szam.jpg", "war.jpg", "dkej.jpg", "demonhunter.jpg", "dudu.jpg", "hunter.jpg", "lock.jpg", "mag.jpg", "monk.jpg", "palek.jpg", "prej.jpg", "rogal.jpg", "szam.jpg", "war.jpg"],
  ["mag.jpg", "demonhunter.jpg", "dudu.jpg", "hunter.jpg", "lock.jpg", "monk.jpg", "palek.jpg", "dkej.jpg", "rogal.jpg", "szam.jpg", "war.jpg", "prej.jpg", "palek.jpg", "prej.jpg", "dudu.jpg", "lock.jpg", "hunter.jpg", "monk.jpg", "rogal.jpg", "szam.jpg", "mag.jpg", "dkej.jpg", "war.jpg", "demonhunter.jpg"],
  ["demonhunter.jpg", "szam.jpg", "dudu.jpg", "monk.jpg", "hunter.jpg", "lock.jpg", "palek.jpg", "prej.jpg", "dkej.jpg", "mag.jpg", "rogal.jpg", "war.jpg", "demonhunter.jpg", "dkej.jpg", "dudu.jpg", "hunter.jpg", "lock.jpg", "mag.jpg", "monk.jpg", "palek.jpg", "prej.jpg", "rogal.jpg", "szam.jpg", "war.jpg"],
  ["rogal.jpg", "lock.jpg", "dkej.jpg", "hunter.jpg", "mag.jpg", "monk.jpg", "palek.jpg", "demonhunter.jpg", "szam.jpg", "war.jpg", "dudu.jpg", "prej.jpg", "palek.jpg", "dudu.jpg", "lock.jpg", "hunter.jpg", "monk.jpg", "prej.jpg", "rogal.jpg", "mag.jpg", "dkej.jpg", "war.jpg", "szam.jpg", "demonhunter.jpg"],
  ["war.jpg", "palek.jpg", "dkej.jpg", "dudu.jpg", "lock.jpg", "monk.jpg", "demonhunter.jpg", "prej.jpg", "rogal.jpg", "mag.jpg", "hunter.jpg", "szam.jpg", "demonhunter.jpg", "hunter.jpg", "dkej.jpg", "lock.jpg", "mag.jpg", "monk.jpg", "palek.jpg", "prej.jpg", "rogal.jpg", "dudu.jpg", "szam.jpg", "war.jpg"],
  ["monk.jpg", "demonhunter.jpg", "dudu.jpg", "dkej.jpg", "mag.jpg", "hunter.jpg", "lock.jpg", "rogal.jpg", "palek.jpg", "prej.jpg", "war.jpg", "szam.jpg", "hunter.jpg", "demonhunter.jpg", "dkej.jpg", "dudu.jpg", "prej.jpg", "lock.jpg", "mag.jpg", "monk.jpg", "palek.jpg", "rogal.jpg", "szam.jpg", "war.jpg"],
  ["dudu.jpg", "szam.jpg", "monk.jpg", "demonhunter.jpg", "dkej.jpg", "dkej.jpg", "prej.jpg", "hunter.jpg", "palek.jpg", "demonhunter.jpg", "lock.jpg", "mag.jpg", "rogal.jpg", "lock.jpg", "mag.jpg", "war.jpg", "palek.jpg", "prej.jpg", "war.jpg", "hunter.jpg", "rogal.jpg", "dudu.jpg", "monk.jpg", "szam.jpg"]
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
  const cards = WOW_CLASSES.flatMap((wowClass) => [wowClass.file, wowClass.file]);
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
    WOW_CLASSES,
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
    WOW_CLASSES,
    createDeck,
    cardsMatch,
    formatTime
  };
}

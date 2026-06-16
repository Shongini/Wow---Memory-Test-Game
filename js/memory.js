(function () {
  const CARD_BACK = "imgwow/tlologowow.jpg";
  const ASSET_PATH = "imgwow/";
  const STORAGE_KEY = "wow-memory-best-score";
  const PREVIEW_MS = 1800;
  const MATCH_DELAY_MS = 700;
  const MISS_DELAY_MS = 1000;

  const boardElement = document.getElementById("board");
  const movesElement = document.getElementById("moves");
  const pairsElement = document.getElementById("pairs");
  const timerElement = document.getElementById("timer");
  const statusElement = document.getElementById("status");
  const bestScoreElement = document.getElementById("best-score");
  const restartButton = document.getElementById("restart-btn");
  const shuffleModeSelect = document.getElementById("shuffle-mode");
  const winOverlay = document.getElementById("win-overlay");
  const winSummaryElement = document.getElementById("win-summary");
  const playAgainButton = document.getElementById("play-again-btn");

  let deck = [];
  let firstCardIndex = null;
  let lockBoard = false;
  let moves = 0;
  let matchedPairs = 0;
  let timerId = null;
  let elapsedSeconds = 0;

  function getClassLabel(fileName) {
    const wowClass = GameLogic.WOW_CLASSES.find((entry) => entry.file === fileName);
    return wowClass ? wowClass.label : "Unknown class";
  }

  function cardImage(fileName) {
    return `url("${ASSET_PATH}${fileName}")`;
  }

  function updateStats() {
    movesElement.textContent = String(moves);
    pairsElement.textContent = `${matchedPairs}/12`;
    timerElement.textContent = GameLogic.formatTime(elapsedSeconds);
  }

  function loadBestScore() {
    const storedRaw = localStorage.getItem(STORAGE_KEY);

    if (!storedRaw) {
      bestScoreElement.textContent = "-";
      return;
    }

    try {
      const stored = JSON.parse(storedRaw);
      bestScoreElement.textContent = `${stored.moves} moves in ${GameLogic.formatTime(stored.time)}`;
    } catch {
      bestScoreElement.textContent = storedRaw;
    }
  }

  function saveBestScore() {
    const storedRaw = localStorage.getItem(STORAGE_KEY);
    const current = { moves, time: elapsedSeconds };
    let stored = null;

    try {
      stored = storedRaw ? JSON.parse(storedRaw) : null;
    } catch {
      stored = null;
    }

    const isBetter =
      !stored ||
      current.moves < stored.moves ||
      (current.moves === stored.moves && current.time < stored.time);

    if (isBetter) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
      bestScoreElement.textContent = `${current.moves} moves in ${GameLogic.formatTime(current.time)}`;
      return true;
    }

    return false;
  }

  function startTimer() {
    if (timerId) {
      return;
    }

    timerId = window.setInterval(() => {
      elapsedSeconds += 1;
      updateStats();
    }, 1000);
  }

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function setStatus(message) {
    statusElement.textContent = message;
  }

  function buildBoard() {
    boardElement.innerHTML = "";

    deck.forEach((fileName, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.id = `c${index}`;
      card.dataset.index = String(index);
      card.dataset.file = fileName;
      card.style.backgroundImage = `url("${CARD_BACK}")`;
      card.setAttribute("aria-label", `Card ${index + 1}, hidden`);
      card.addEventListener("click", () => revealCard(index));
      boardElement.appendChild(card);
    });
  }

  function revealAllCards() {
    const cards = boardElement.querySelectorAll(".card");
    cards.forEach((card) => {
      card.classList.add("card--revealed");
      card.style.backgroundImage = cardImage(card.dataset.file);
    });
  }

  function hideUnmatchedCards() {
    const cards = boardElement.querySelectorAll(".card:not(.card--matched)");
    cards.forEach((card) => {
      card.classList.remove("card--revealed", "card--active");
      card.style.backgroundImage = `url("${CARD_BACK}")`;
      card.setAttribute("aria-label", `Card ${Number(card.dataset.index) + 1}, hidden`);
    });
  }

  function revealCard(index) {
    if (lockBoard) {
      return;
    }

    const card = document.getElementById(`c${index}`);
    if (!card || card.classList.contains("card--matched") || card.classList.contains("card--revealed")) {
      return;
    }

    card.classList.add("card--revealed", "card--active");
    card.style.backgroundImage = cardImage(deck[index]);
    card.setAttribute("aria-label", `${getClassLabel(deck[index])}, revealed`);

    if (firstCardIndex === null) {
      firstCardIndex = index;
      setStatus("Find the matching class.");
      return;
    }

    if (firstCardIndex === index) {
      return;
    }

    lockBoard = true;
    startTimer();
    moves += 1;
    updateStats();

    const firstCard = document.getElementById(`c${firstCardIndex}`);
    const secondCard = card;

    if (GameLogic.cardsMatch(deck[firstCardIndex], deck[index])) {
      setStatus("Match found!");
      window.setTimeout(() => {
        firstCard.classList.add("card--matched");
        secondCard.classList.add("card--matched");
        firstCard.classList.remove("card--active");
        secondCard.classList.remove("card--active");
        firstCard.setAttribute("aria-label", `${getClassLabel(deck[firstCardIndex])}, matched`);
        secondCard.setAttribute("aria-label", `${getClassLabel(deck[index])}, matched`);

        matchedPairs += 1;
        firstCardIndex = null;
        lockBoard = false;
        updateStats();

        if (matchedPairs === 12) {
          finishGame();
        } else {
          setStatus("Great! Keep going.");
        }
      }, MATCH_DELAY_MS);
      return;
    }

    setStatus("Miss. Try again.");
    window.setTimeout(() => {
      firstCard.classList.remove("card--revealed", "card--active");
      secondCard.classList.remove("card--revealed", "card--active");
      firstCard.style.backgroundImage = `url("${CARD_BACK}")`;
      secondCard.style.backgroundImage = `url("${CARD_BACK}")`;
      firstCard.setAttribute("aria-label", `Card ${firstCardIndex + 1}, hidden`);
      secondCard.setAttribute("aria-label", `Card ${index + 1}, hidden`);
      firstCardIndex = null;
      lockBoard = false;
    }, MISS_DELAY_MS);
  }

  function finishGame() {
    stopTimer();
    const isBest = saveBestScore();
    winSummaryElement.textContent = `You won in ${moves} moves and ${GameLogic.formatTime(elapsedSeconds)}.${isBest ? " New best score!" : ""}`;
    winOverlay.hidden = false;
    setStatus("Victory!");
  }

  function startGame() {
    stopTimer();
    winOverlay.hidden = true;
    lockBoard = true;
    firstCardIndex = null;
    moves = 0;
    matchedPairs = 0;
    elapsedSeconds = 0;
    updateStats();

    const mode = shuffleModeSelect.value === "legacy" ? "legacy" : "shuffle";
    deck = GameLogic.createDeck(mode);
    buildBoard();
    setStatus("Memorize the board...");
    revealAllCards();

    window.setTimeout(() => {
      hideUnmatchedCards();
      lockBoard = false;
      setStatus("Your turn. Find all 12 class pairs.");
    }, PREVIEW_MS);
  }

  restartButton.addEventListener("click", startGame);
  playAgainButton.addEventListener("click", startGame);
  shuffleModeSelect.addEventListener("change", startGame);

  loadBestScore();
  startGame();
})();

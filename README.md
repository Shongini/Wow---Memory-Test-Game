# WoW Memory Test Game

A browser memory game inspired by [World of Warcraft](https://worldofwarcraft.com) class icons.  
Match all **12 pairs** (24 cards) with the fewest moves and the fastest time.

Repository: [github.com/Shongini/Wow---Memory-Test-Game](https://github.com/Shongini/Wow---Memory-Test-Game)

## Features

- 12 WoW-inspired class pairs
- Move counter, timer, and best score (saved in browser)
- Short board preview at the start of each round
- Two board modes:
  - **Random shuffle** (recommended)
  - **Classic layouts** (original preset boards)
- Responsive layout for desktop and mobile
- No jQuery dependency (vanilla JavaScript)
- Basic automated tests for deck logic

## Quick start

### Option 1: Open directly

1. Clone the repository
2. Open `index.html` in your browser

> `imgwow/` assets are included in the repository, so manual unpacking is not required.

### Option 2: Local dev server (recommended)

```bash
git clone https://github.com/Shongini/Wow---Memory-Test-Game.git
cd Wow---Memory-Test-Game
npm install
npm run dev
```

Then open: `http://localhost:4173`

## Scripts

| Command | Description |
|---|---|
| `npm run setup` | Extract `imgwow.7z` if assets are missing |
| `npm start` | Run local static server on port `4173` |
| `npm run dev` | Setup assets + start server |
| `npm test` | Run game logic tests |

## Project structure

```text
.
├── index.html          # Main game entry point
├── gra.html            # Legacy redirect to index.html
├── main.css            # UI styles
├── js/
│   ├── game-logic.js   # Deck generation and helpers
│   └── memory.js       # Game UI and interactions
├── imgwow/             # Game image assets
├── imgwow.7z           # Original asset archive (optional fallback)
├── scripts/
│   └── extract-assets.js
└── tests/
    └── game-logic.test.js
```

## GitHub Pages

This project is static and can be deployed directly from the repository root.

1. Go to repository **Settings → Pages**
2. Set source to **Deploy from branch**
3. Select branch `main` and folder `/ (root)`
4. Save

Your game will be available under your GitHub Pages URL.

## QA / testing notes

Automated tests cover:

- valid 12-pair deck generation
- legacy layout validation
- card matching helper
- timer formatting

Manual checks performed during refactor:

- board preview and hide cycle
- match / miss card restore behavior
- win overlay and play again flow
- best score persistence in `localStorage`
- responsive layout on smaller screens

## Legacy note

Older versions required unpacking `imgwow.7z` manually and opening `gra.html` with jQuery.  
Current version uses `index.html` and includes assets in `imgwow/`.

## Author

**Dawid Chryc**  
QA Engineer portfolio project

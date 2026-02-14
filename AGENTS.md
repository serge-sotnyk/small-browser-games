## Overview

**small-browser-games** — Simple browser games that work as static files without a server.

- Each game is a self-contained folder in `games/<name>/`
- TypeScript + Vite for development and bundling
- Built output committed to `dist/` for serving via raw.githack.com
- Game state saved in browser localStorage

## Commands

```bash
# Install dependencies
npm install

# Dev server with hot reload
npm run dev

# Build all games to dist/
npm run build

# Preview built output
npm run preview
```

## Project Structure

```
games/                    # Each game in its own folder
├── example/              # Example game (template for new games)
│   ├── index.html        # Entry point
│   └── src/
│       └── main.ts       # Game source
shared/                   # Shared utilities across games
├── storage.ts            # localStorage helper (save/load/clear)
dist/                     # Built output (committed, served by raw.githack.com)
docs/
├── commands/             # AI workflow command files
└── features/             # Feature plans
vite.config.ts            # Vite config with auto-discovery of games
tsconfig.json             # TypeScript config
```

## Code Style

- TypeScript strict mode, target ES2020
- Comments and code in English
- Each game is independent — avoid cross-game dependencies
- Use `shared/` for reusable utilities (localStorage, canvas helpers)
- No external runtime dependencies — games must work as static files
- After adding/modifying a game, run `npm run build` and commit `dist/`

## Adding a New Game

1. Create `games/<name>/index.html` and `games/<name>/src/main.ts`
2. Use `games/example/` as a template
3. Run `npm run dev` to develop with hot reload
4. Run `npm run build` to produce `dist/<name>/`
5. Commit both source and `dist/` output

## Serving

Games are served via raw.githack.com:
```
https://raw.githack.com/serge-sotnyk/small-browser-games/main/dist/<game-name>/index.html
```

# Small Browser Games

Simple browser games — static files, no server required.

## Setup

```bash
npm install
```

## Development

Dev server with hot reload:

```bash
npm run dev
```

Open `http://localhost:5173/games/example/` in browser.

## Build

```bash
npm run build
```

Built files go to `dist/`. Preview the build locally:

```bash
npm run preview
```

## Serving static files locally (without Vite)

```bash
npx serve dist
```

Then open `http://localhost:3000/games/example/`.

## Playing on GitHub via raw.githack.com

After pushing, games are available at:

```
https://raw.githack.com/serge-sotnyk/small-browser-games/main/dist/games/<game-name>/index.html
```

Example game:

```
https://raw.githack.com/serge-sotnyk/small-browser-games/main/dist/games/example/index.html
```

## Adding a new game

1. Create `games/<name>/index.html` and `games/<name>/src/main.ts`
2. Use `games/example/` as a template
3. `npm run dev` — develop with hot reload
4. `npm run build` — build to `dist/`
5. Commit both source and `dist/`

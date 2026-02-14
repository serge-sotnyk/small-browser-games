import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import { readdirSync, existsSync } from 'node:fs'

// Auto-discover all games: each game has games/<name>/index.html
function discoverGames(): Record<string, string> {
  const gamesDir = resolve(import.meta.dirname, 'games')
  if (!existsSync(gamesDir)) return {}

  const entries: Record<string, string> = {}
  for (const name of readdirSync(gamesDir, { withFileTypes: true })) {
    if (!name.isDirectory()) continue
    const indexPath = resolve(gamesDir, name.name, 'index.html')
    if (existsSync(indexPath)) {
      entries[name.name] = indexPath
    }
  }
  return entries
}

export default defineConfig({
  // Relative paths — critical for raw.githack.com
  base: './',
  build: {
    outDir: resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: discoverGames(),
    },
  },
})

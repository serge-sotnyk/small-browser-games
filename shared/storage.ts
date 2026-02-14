// Utility for saving/loading game state in localStorage

const PREFIX = 'sbg_'

export function saveState<T>(gameId: string, state: T): void {
  localStorage.setItem(PREFIX + gameId, JSON.stringify(state))
}

export function loadState<T>(gameId: string): T | null {
  const raw = localStorage.getItem(PREFIX + gameId)
  if (raw === null) return null
  return JSON.parse(raw) as T
}

export function clearState(gameId: string): void {
  localStorage.removeItem(PREFIX + gameId)
}

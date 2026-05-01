// ============================================
// ELI5 — History Manager (localStorage)
// ============================================

import { HISTORY_KEY, MAX_HISTORY } from './constants'

/**
 * Load history from localStorage.
 * @returns {HistoryEntry[]}
 */
export function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

/**
 * Save a new entry to history.
 * @param {{ topic: string, levelId: string, result: object, timestamp: number }} entry
 */
export function saveHistory(entry) {
  try {
    const history = loadHistory()
    // Deduplicate by topic+level
    const filtered = history.filter(
      (h) => !(h.topic === entry.topic && h.levelId === entry.levelId)
    )
    const updated = [entry, ...filtered].slice(0, MAX_HISTORY)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated))
    return updated
  } catch {
    return []
  }
}

/**
 * Clear all history.
 */
export function clearHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY)
  } catch { /* noop */ }
}

/**
 * Remove a single history entry by index.
 */
export function removeHistoryEntry(index) {
  try {
    const history = loadHistory()
    history.splice(index, 1)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
    return history
  } catch {
    return []
  }
}

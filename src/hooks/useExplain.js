// ============================================
// ELI5 — useExplain Hook
// ============================================

import { useState, useCallback } from 'react'
import { fetchExplanation, fetchAllLevels } from '../lib/api'
import { saveHistory, loadHistory } from '../lib/history'

/**
 * Central state machine for the explanation flow.
 * @param {string} apiKey
 */
export function useExplain(apiKey) {
  const [topic, setTopic] = useState('')
  const [levelId, setLevelId] = useState('kid')
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('idle') // idle | loading | success | error | loadingAll
  const [error, setError] = useState(null)
  const [allResults, setAllResults] = useState(null) // { kid, student, engineer }
  const [history, setHistory] = useState(() => loadHistory())

  const explain = useCallback(
    async (overrideTopic, overrideLevel) => {
      const t = (overrideTopic ?? topic).trim()
      const l = overrideLevel ?? levelId

      if (!t) return
      if (!apiKey) {
        setError('Please enter your Anthropic API key in Settings ⚙️')
        setStatus('error')
        return
      }

      setStatus('loading')
      setError(null)
      setResult(null)
      setAllResults(null)

      try {
        const data = await fetchExplanation(t, l, apiKey)
        setResult(data)
        setStatus('success')

        // Persist to history
        const entry = {
          topic: t,
          levelId: l,
          result: data,
          timestamp: Date.now(),
        }
        const updated = saveHistory(entry)
        setHistory(updated)
      } catch (err) {
        setError(err.message)
        setStatus('error')
      }
    },
    [topic, levelId, apiKey]
  )

  const explainAll = useCallback(
    async (overrideTopic) => {
      const t = (overrideTopic ?? topic).trim()
      if (!t) return
      if (!apiKey) {
        setError('Please enter your Anthropic API key in Settings ⚙️')
        setStatus('error')
        return
      }

      setStatus('loadingAll')
      setError(null)
      setResult(null)
      setAllResults(null)

      try {
        const data = await fetchAllLevels(t, apiKey)
        setAllResults(data)
        setResult(data[levelId])
        setStatus('success')

        // Save each level to history
        Object.entries(data).forEach(([lvl, res]) => {
          saveHistory({ topic: t, levelId: lvl, result: res, timestamp: Date.now() })
        })
        setHistory(loadHistory())
      } catch (err) {
        setError(err.message)
        setStatus('error')
      }
    },
    [topic, levelId, apiKey]
  )

  const loadFromHistory = useCallback((entry) => {
    setTopic(entry.topic)
    setLevelId(entry.levelId)
    setResult(entry.result)
    setAllResults(null)
    setStatus('success')
    setError(null)
  }, [])

  const reset = useCallback(() => {
    setResult(null)
    setAllResults(null)
    setStatus('idle')
    setError(null)
  }, [])

  return {
    topic,
    setTopic,
    levelId,
    setLevelId,
    result,
    allResults,
    status,
    error,
    history,
    setHistory,
    explain,
    explainAll,
    loadFromHistory,
    reset,
    isLoading: status === 'loading' || status === 'loadingAll',
  }
}

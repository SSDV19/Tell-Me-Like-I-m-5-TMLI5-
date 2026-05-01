import { useState } from 'react'
import { Header } from './components/Header'
import { LevelPicker } from './components/LevelPicker'
import { SearchBar } from './components/SearchBar'
import { TopicPills } from './components/TopicPills'
import { OutputPanel } from './components/OutputPanel'
import { HistorySidebar } from './components/HistorySidebar'
import { SettingsModal } from './components/SettingsModal'
import { AllLevelsView } from './components/AllLevelsView'
import { useExplain } from './hooks/useExplain'
import styles from './App.module.css'

export default function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('eli5_api_key') || '')
  const [showSettings, setShowSettings] = useState(!localStorage.getItem('eli5_api_key'))
  const [showHistory, setShowHistory] = useState(false)

  const {
    topic, setTopic,
    levelId, setLevelId,
    result, allResults,
    status, error,
    history, setHistory,
    explain, explainAll,
    loadFromHistory,
    reset,
    isLoading,
  } = useExplain(apiKey)

  function handleSaveKey(key) {
    setApiKey(key)
    localStorage.setItem('eli5_api_key', key)
    setShowSettings(false)
  }

  function handleExplain() {
    explain(topic, levelId)
  }

  function handleTopicPick(t) {
    setTopic(t)
    explain(t, levelId)
  }

  function handleLevelSwitch(l) {
    setLevelId(l)
    if (result || allResults) explain(topic, l)
  }

  return (
    <div className={styles.appShell}>
      {/* Ambient background blobs */}
      <div className={styles.bgBlob1} />
      <div className={styles.bgBlob2} />

      <div className={styles.layout}>
        {/* History sidebar */}
        {showHistory && (
          <HistorySidebar
            history={history}
            onSelect={(entry) => { loadFromHistory(entry); setShowHistory(false) }}
            onClose={() => setShowHistory(false)}
            setHistory={setHistory}
          />
        )}

        {/* Main column */}
        <main className={styles.main}>
          <Header
            onSettingsClick={() => setShowSettings(true)}
            onHistoryClick={() => setShowHistory((v) => !v)}
            historyCount={history.length}
          />

          <LevelPicker active={levelId} onChange={handleLevelSwitch} />

          <SearchBar
            value={topic}
            onChange={setTopic}
            onSubmit={handleExplain}
            onExplainAll={() => explainAll(topic)}
            isLoading={isLoading}
            status={status}
          />

          <TopicPills onPick={handleTopicPick} />

          {/* Error */}
          {status === 'error' && (
            <div className={styles.errorBanner}>
              <span>⚠️</span> {error}
            </div>
          )}

          {/* All-levels view */}
          {allResults && (
            <AllLevelsView
              topic={topic}
              results={allResults}
              activeLevel={levelId}
              onLevelClick={handleLevelSwitch}
            />
          )}

          {/* Single level output */}
          {result && !allResults && (
            <OutputPanel
              topic={topic}
              levelId={levelId}
              result={result}
              onExplainAll={() => explainAll(topic)}
            />
          )}

          {/* Empty state */}
          {status === 'idle' && (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>🧠</div>
              <p className={styles.emptyTitle}>Drop any topic above</p>
              <p className={styles.emptySubtitle}>
                From quantum physics to sourdough bread — we'll break it down.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Settings modal */}
      {showSettings && (
        <SettingsModal
          apiKey={apiKey}
          onSave={handleSaveKey}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}

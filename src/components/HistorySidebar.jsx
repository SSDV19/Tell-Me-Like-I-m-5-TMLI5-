import { X, Trash2, Clock } from 'lucide-react'
import { LEVELS } from '../lib/constants'
import { clearHistory, removeHistoryEntry } from '../lib/history'
import styles from './HistorySidebar.module.css'

function timeAgo(ts) {
  const diff = Date.now() - ts
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export function HistorySidebar({ history, onSelect, onClose, setHistory }) {
  function handleClearAll() {
    clearHistory()
    setHistory([])
  }

  function handleRemove(e, index) {
    e.stopPropagation()
    const updated = removeHistoryEntry(index)
    setHistory(updated)
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <div className={styles.title}>
          <Clock size={14} />
          History
        </div>
        <div className={styles.headerActions}>
          {history.length > 0 && (
            <button className={styles.clearBtn} onClick={handleClearAll} title="Clear all">
              <Trash2 size={13} />
            </button>
          )}
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close history">
            <X size={16} />
          </button>
        </div>
      </div>

      <div className={styles.list}>
        {history.length === 0 ? (
          <div className={styles.empty}>
            <p>No history yet.</p>
            <p>Explain a topic to get started!</p>
          </div>
        ) : (
          history.map((entry, i) => {
            const level = LEVELS[entry.levelId]
            return (
              <button
                key={i}
                className={styles.entry}
                onClick={() => onSelect(entry)}
              >
                <div className={styles.entryTop}>
                  <span className={styles.entryEmoji}>{level?.emoji}</span>
                  <span className={`${styles.entryLevel} ${styles[entry.levelId]}`}>
                    {level?.label}
                  </span>
                  <span className={styles.entryTime}>{timeAgo(entry.timestamp)}</span>
                  <button
                    className={styles.removeBtn}
                    onClick={(e) => handleRemove(e, i)}
                    aria-label="Remove entry"
                  >
                    <X size={11} />
                  </button>
                </div>
                <div className={styles.entryTopic}>{entry.topic}</div>
                {entry.result?.headline && (
                  <div className={styles.entryHeadline}>{entry.result.headline}</div>
                )}
              </button>
            )
          })
        )}
      </div>
    </aside>
  )
}

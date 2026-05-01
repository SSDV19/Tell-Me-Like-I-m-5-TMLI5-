import { Settings, History, Zap } from 'lucide-react'
import styles from './Header.module.css'

export function Header({ onSettingsClick, onHistoryClick, historyCount }) {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <div className={styles.logo}>
          <Zap size={18} strokeWidth={2.5} />
        </div>
        <div>
          <h1 className={styles.title}>ELI5</h1>
          <p className={styles.tagline}>Explain Like I'm 5</p>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.iconBtn}
          onClick={onHistoryClick}
          title="View history"
          aria-label="View history"
        >
          <History size={18} />
          {historyCount > 0 && (
            <span className={styles.badge}>{historyCount}</span>
          )}
        </button>
        <button
          className={styles.iconBtn}
          onClick={onSettingsClick}
          title="Settings"
          aria-label="Open settings"
        >
          <Settings size={18} />
        </button>
      </div>
    </header>
  )
}

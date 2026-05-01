import { useRef } from 'react'
import { Search, Loader2, Layers } from 'lucide-react'
import styles from './SearchBar.module.css'

export function SearchBar({ value, onChange, onSubmit, onExplainAll, isLoading, status }) {
  const inputRef = useRef(null)

  function handleKey(e) {
    if (e.key === 'Enter' && !isLoading) onSubmit()
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.inputRow}>
        <div className={styles.inputWrap}>
          <Search className={styles.searchIcon} size={16} />
          <input
            ref={inputRef}
            className={styles.input}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Type any topic… e.g. How does WiFi work?"
            maxLength={120}
            disabled={isLoading}
            aria-label="Topic to explain"
            autoComplete="off"
            spellCheck="false"
          />
          {value && !isLoading && (
            <button
              className={styles.clearBtn}
              onClick={() => { onChange(''); inputRef.current?.focus() }}
              aria-label="Clear input"
            >
              ×
            </button>
          )}
        </div>

        <button
          className={`${styles.explainBtn} ${isLoading ? styles.loading : ''}`}
          onClick={onSubmit}
          disabled={isLoading || !value.trim()}
          aria-label="Explain topic"
        >
          {isLoading && status === 'loading' ? (
            <Loader2 size={16} className={styles.spin} />
          ) : null}
          {isLoading && status === 'loading' ? 'Thinking…' : 'Explain ↗'}
        </button>
      </div>

      <button
        className={`${styles.allBtn} ${isLoading && status === 'loadingAll' ? styles.allLoading : ''}`}
        onClick={onExplainAll}
        disabled={isLoading || !value.trim()}
      >
        {isLoading && status === 'loadingAll' ? (
          <Loader2 size={13} className={styles.spin} />
        ) : (
          <Layers size={13} />
        )}
        {isLoading && status === 'loadingAll' ? 'Loading all 3 levels…' : 'Explain at all 3 levels'}
      </button>
    </div>
  )
}

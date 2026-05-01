import { LEVELS } from '../lib/constants'
import styles from './LevelPicker.module.css'

export function LevelPicker({ active, onChange }) {
  return (
    <div className={styles.picker} role="group" aria-label="Explanation level">
      {Object.values(LEVELS).map((level) => (
        <button
          key={level.id}
          className={`${styles.btn} ${active === level.id ? styles[level.id] : ''}`}
          onClick={() => onChange(level.id)}
          aria-pressed={active === level.id}
        >
          <span className={styles.emoji}>{level.emoji}</span>
          <span className={styles.label}>{level.label}</span>
          <span className={styles.tagline}>{level.tagline}</span>
        </button>
      ))}
    </div>
  )
}

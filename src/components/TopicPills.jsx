import { SUGGESTED_TOPICS } from '../lib/constants'
import styles from './TopicPills.module.css'

export function TopicPills({ onPick }) {
  return (
    <div className={styles.row} aria-label="Suggested topics">
      <span className={styles.hint}>Try:</span>
      {SUGGESTED_TOPICS.map(({ label, topic }) => (
        <button
          key={topic}
          className={styles.pill}
          onClick={() => onPick(topic)}
          title={topic}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

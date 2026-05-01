import { LEVELS } from '../lib/constants'
import { ConceptDiagram } from './ConceptDiagram'
import styles from './AllLevelsView.module.css'

export function AllLevelsView({ topic, results, activeLevel, onLevelClick }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.topicLabel}>"{topic}"</span>
        <span className={styles.allBadge}>All 3 Levels</span>
      </div>

      <div className={styles.grid}>
        {Object.values(LEVELS).map((level) => {
          const result = results[level.id]
          if (!result) return null
          return (
            <div
              key={level.id}
              className={`${styles.levelCard} ${styles[level.id]} ${activeLevel === level.id ? styles.active : ''}`}
              onClick={() => onLevelClick(level.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onLevelClick(level.id)}
              aria-label={`View ${level.label} explanation`}
            >
              <div className={styles.levelHeader}>
                <span className={styles.emoji}>{level.emoji}</span>
                <span className={styles.levelName}>{level.label}</span>
              </div>

              {result.headline && (
                <div className={styles.headline}>{result.headline}</div>
              )}

              <p className={styles.explanationText}>{result.explanation}</p>

              {result.key_points?.length > 0 && (
                <ul className={styles.points}>
                  {result.key_points.map((p, i) => (
                    <li key={i} className={styles.point}>
                      <span className={styles.pointDot} />
                      {p}
                    </li>
                  ))}
                </ul>
              )}

              {result.diagram_nodes?.length > 1 && (
                <div className={styles.diagramWrap}>
                  <ConceptDiagram
                    nodes={result.diagram_nodes}
                    edges={result.diagram_edges || []}
                    levelId={level.id}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

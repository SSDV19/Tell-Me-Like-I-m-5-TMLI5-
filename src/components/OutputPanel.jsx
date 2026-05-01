import { useState } from 'react'
import { Copy, Check, Sparkles, Layers } from 'lucide-react'
import { ConceptDiagram } from './ConceptDiagram'
import { LEVELS } from '../lib/constants'
import styles from './OutputPanel.module.css'

export function OutputPanel({ topic, levelId, result, onExplainAll }) {
  const [copied, setCopied] = useState(false)
  const level = LEVELS[levelId]

  function copyText() {
    const text = [
      `Topic: ${topic}`,
      `Level: ${level.label}`,
      '',
      result.headline,
      '',
      result.explanation,
      '',
      'Example:',
      result.example,
      '',
      'Key Points:',
      ...(result.key_points || []).map((p) => `• ${p}`),
      '',
      'Fun Fact:',
      result.fun_fact,
    ].join('\n')

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className={`${styles.panel} ${styles[levelId]}`} aria-live="polite">
      {/* Topic + copy */}
      <div className={styles.panelHeader}>
        <div className={styles.levelChip}>
          <span>{level.emoji}</span>
          <span>{level.label}</span>
        </div>
        <button className={styles.copyBtn} onClick={copyText} aria-label="Copy explanation">
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* Headline */}
      {result.headline && (
        <h2 className={styles.headline}>{result.headline}</h2>
      )}

      {/* Explanation */}
      <div className={styles.card}>
        <div className={styles.cardLabel}>
          <span className={`${styles.dot} ${styles[`dot_${levelId}`]}`} />
          Explanation
        </div>
        <p className={styles.explanationText}>{result.explanation}</p>
      </div>

      {/* Example */}
      {result.example && (
        <div className={`${styles.card} ${styles.exampleCard}`}>
          <div className={styles.cardLabel}>
            <span className={`${styles.dot} ${styles.dot_example}`} />
            Real-world example
          </div>
          <p className={styles.explanationText}>{result.example}</p>
        </div>
      )}

      {/* Key points */}
      {result.key_points?.length > 0 && (
        <div className={styles.card}>
          <div className={styles.cardLabel}>
            <span className={`${styles.dot} ${styles[`dot_${levelId}`]}`} />
            Key takeaways
          </div>
          <ul className={styles.keyPoints}>
            {result.key_points.map((point, i) => (
              <li key={i} className={styles.keyPoint}>
                <span className={styles.keyDot} />
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Diagram */}
      {result.diagram_nodes?.length > 1 && (
        <div className={styles.diagramSection}>
          <div className={styles.cardLabel} style={{ marginBottom: '12px' }}>
            <span className={`${styles.dot} ${styles[`dot_${levelId}`]}`} />
            Visual breakdown
          </div>
          <ConceptDiagram
            nodes={result.diagram_nodes}
            edges={result.diagram_edges || []}
            levelId={levelId}
          />
        </div>
      )}

      {/* Fun fact */}
      {result.fun_fact && (
        <div className={`${styles.card} ${styles.funFactCard}`}>
          <div className={styles.cardLabel}>
            <Sparkles size={12} style={{ color: 'var(--kid-accent)' }} />
            Fun fact
          </div>
          <p className={styles.explanationText}>{result.fun_fact}</p>
        </div>
      )}

      {/* CTA */}
      <button className={styles.allLevelsBtn} onClick={onExplainAll}>
        <Layers size={14} />
        Compare all 3 explanation levels
      </button>
    </div>
  )
}

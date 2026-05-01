import { useState } from 'react'
import { X, Key, ExternalLink } from 'lucide-react'
import styles from './SettingsModal.module.css'

export function SettingsModal({ apiKey, onSave, onClose }) {
  const [value, setValue] = useState(apiKey || '')
  const [show, setShow] = useState(false)

  function handleSave() {
    if (value.trim()) onSave(value.trim())
  }

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-label="Settings">
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>
            <Key size={16} />
            Settings
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className={styles.body}>
          <label className={styles.label}>
            Anthropic API Key
          </label>
          <p className={styles.hint}>
            Required to call Claude. Your key is stored locally in your browser and never sent anywhere except Anthropic's API.
          </p>

          <div className={styles.inputRow}>
            <input
              className={styles.input}
              type={show ? 'text' : 'password'}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              placeholder="sk-ant-..."
              autoComplete="off"
              spellCheck="false"
            />
            <button
              className={styles.toggleBtn}
              onClick={() => setShow((v) => !v)}
              type="button"
            >
              {show ? 'Hide' : 'Show'}
            </button>
          </div>

          <a
            className={styles.link}
            href="https://console.anthropic.com/keys"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get an API key from Anthropic Console
            <ExternalLink size={12} />
          </a>
        </div>

        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button
            className={styles.saveBtn}
            onClick={handleSave}
            disabled={!value.trim()}
          >
            Save Key
          </button>
        </div>
      </div>
    </div>
  )
}

// ============================================
// ELI5 — App Constants
// ============================================

export const LEVELS = {
  kid: {
    id: 'kid',
    label: 'Kid',
    emoji: '🧒',
    tagline: 'Like I am 5',
    persona: 'a curious 5-year-old child with no technical background',
    instruction:
      'Use very simple words, short sentences, and a fun friendly tone. Use a real-life analogy like toys, food, or animals. Avoid all technical terms.',
    accentVar: '--kid-accent',
    bgVar: '--kid-bg',
    textVar: '--kid-text',
    borderVar: '--kid-border',
    softVar: '--kid-accent-soft',
  },
  student: {
    id: 'student',
    label: 'Student',
    emoji: '🎓',
    tagline: 'Like I am in high school',
    persona: 'a curious high school or college student with basic science knowledge',
    instruction:
      'Use clear explanations with some technical terms, but define them simply. Include a real-world application or why it matters.',
    accentVar: '--student-accent',
    bgVar: '--student-bg',
    textVar: '--student-text',
    borderVar: '--student-border',
    softVar: '--student-accent-soft',
  },
  engineer: {
    id: 'engineer',
    label: 'Engineer',
    emoji: '⚙️',
    tagline: 'Like I am a professional',
    persona: 'a software or hardware engineer who is smart but new to this specific domain',
    instruction:
      'Be technically precise. Use domain-specific vocabulary, mention underlying mechanisms, trade-offs, and real implementation details.',
    accentVar: '--engineer-accent',
    bgVar: '--engineer-bg',
    textVar: '--engineer-text',
    borderVar: '--engineer-border',
    softVar: '--engineer-accent-soft',
  },
}

export const SUGGESTED_TOPICS = [
  { label: 'Semiconductor', topic: 'How semiconductors work' },
  { label: 'Quantum entanglement', topic: 'Quantum entanglement' },
  { label: 'Vaccines', topic: 'How vaccines train your immune system' },
  { label: 'Black holes', topic: 'What is a black hole' },
  { label: 'Machine learning', topic: 'How machine learning works' },
  { label: 'Blockchain', topic: 'What is blockchain' },
  { label: 'GPS', topic: 'How GPS pinpoints your location' },
  { label: 'CRISPR', topic: 'CRISPR gene editing' },
  { label: 'Transformer AI', topic: 'How transformer models work in AI' },
  { label: 'TCP/IP', topic: 'How the internet transfers data with TCP/IP' },
]

export const MODEL = 'claude-sonnet-4-20250514'
export const MAX_TOKENS = 1200

export const HISTORY_KEY = 'eli5_history'
export const MAX_HISTORY = 20

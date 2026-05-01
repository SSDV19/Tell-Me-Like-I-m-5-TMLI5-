// ============================================
// ELI5 — Anthropic API Client
// ============================================

import { MODEL, MAX_TOKENS, LEVELS } from './constants'

const API_URL = 'https://api.anthropic.com/v1/messages'

/**
 * Build the structured prompt for a given topic + level.
 */
function buildPrompt(topic, levelId) {
  const level = LEVELS[levelId]

  return `You are an expert teacher explaining "${topic}" to ${level.persona}.

${level.instruction}

Respond ONLY with a valid JSON object — no markdown fences, no extra text, just the raw JSON.

Schema:
{
  "headline": "A punchy 6-10 word summary of the topic",
  "explanation": "2-4 clear sentences explaining the topic at exactly this level",
  "example": "1-2 sentences with a vivid real-world analogy or concrete example",
  "key_points": ["point 1", "point 2", "point 3"],
  "diagram_nodes": ["Concept A", "Concept B", "Concept C", "Concept D"],
  "diagram_edges": [
    ["Concept A", "Concept B", "short label"],
    ["Concept B", "Concept C", "short label"]
  ],
  "fun_fact": "One surprising or counterintuitive fact about this topic"
}

Rules:
- diagram_nodes: 3–5 key concepts, short names (1–3 words each)
- diagram_edges: connect them meaningfully, edge labels max 3 words
- key_points: exactly 3 bullet-style takeaways
- Match vocabulary and complexity strictly to the level persona
- fun_fact must be genuinely interesting and accurate`
}

/**
 * Call the Anthropic API and return parsed explanation data.
 * @param {string} topic
 * @param {string} levelId - 'kid' | 'student' | 'engineer'
 * @param {string} apiKey
 * @returns {Promise<ExplanationResult>}
 */
export async function fetchExplanation(topic, levelId, apiKey) {
  if (!apiKey) throw new Error('No API key provided. Add your key in Settings.')

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      messages: [
        {
          role: 'user',
          content: buildPrompt(topic, levelId),
        },
      ],
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    const msg = err?.error?.message || `API error ${response.status}`
    throw new Error(msg)
  }

  const data = await response.json()
  const raw = data.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('')

  // Strip any accidental markdown fences
  const clean = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim()

  try {
    return JSON.parse(clean)
  } catch {
    throw new Error('Failed to parse AI response. Please try again.')
  }
}

/**
 * Fetch all 3 levels in parallel.
 * @param {string} topic
 * @param {string} apiKey
 */
export async function fetchAllLevels(topic, apiKey) {
  const [kid, student, engineer] = await Promise.all([
    fetchExplanation(topic, 'kid', apiKey),
    fetchExplanation(topic, 'student', apiKey),
    fetchExplanation(topic, 'engineer', apiKey),
  ])
  return { kid, student, engineer }
}

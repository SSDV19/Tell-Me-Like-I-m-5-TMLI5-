import styles from './ConceptDiagram.module.css'

const LEVEL_COLORS = {
  kid:      { bg: '#2a1f08', node: '#332509', stroke: '#f5a623', text: '#fbd47a', edge: 'rgba(245,166,35,0.4)' },
  student:  { bg: '#081828', node: '#091e32', stroke: '#4d9de0', text: '#93c5fd', edge: 'rgba(77,157,224,0.4)' },
  engineer: { bg: '#130e22', node: '#180f2c', stroke: '#9b72f5', text: '#c4b5fd', edge: 'rgba(155,114,245,0.4)' },
}

const BOX_W = 120
const BOX_H = 46
const SVG_W = 600

function getPositions(nodes) {
  const cols = Math.min(nodes.length, 4)
  const rows = Math.ceil(nodes.length / cols)
  const rowHeight = 100
  const totalH = rows * rowHeight + 40

  const totalW = cols * BOX_W + (cols - 1) * 48
  const startX = (SVG_W - totalW) / 2

  return { positions: nodes.map((_, i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    return {
      x: startX + col * (BOX_W + 48) + BOX_W / 2,
      y: 30 + row * rowHeight + BOX_H / 2,
    }
  }), totalH }
}

function wrapText(text, maxChars = 14) {
  const words = text.split(' ')
  const lines = []
  let line = ''
  for (const w of words) {
    if ((line + ' ' + w).trim().length > maxChars) {
      if (line) lines.push(line.trim())
      line = w
    } else {
      line = (line + ' ' + w).trim()
    }
  }
  if (line) lines.push(line.trim())
  return lines.slice(0, 3)
}

export function ConceptDiagram({ nodes = [], edges = [], levelId = 'kid' }) {
  if (!nodes.length) return null

  const colors = LEVEL_COLORS[levelId] || LEVEL_COLORS.kid
  const { positions, totalH } = getPositions(nodes)

  const nodeIndex = Object.fromEntries(nodes.map((n, i) => [n, i]))

  return (
    <div className={styles.wrap}>
      <svg
        viewBox={`0 0 ${SVG_W} ${totalH}`}
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        className={styles.svg}
        aria-label="Concept diagram"
        role="img"
      >
        {/* Edges */}
        {edges.map(([from, to, label], i) => {
          const fi = nodeIndex[from]
          const ti = nodeIndex[to]
          if (fi == null || ti == null) return null
          const p1 = positions[fi]
          const p2 = positions[ti]
          const mx = (p1.x + p2.x) / 2
          const my = (p1.y + p2.y) / 2
          return (
            <g key={i}>
              <line
                x1={p1.x} y1={p1.y}
                x2={p2.x} y2={p2.y}
                stroke={colors.stroke}
                strokeWidth="1.5"
                strokeDasharray="5 4"
                opacity="0.5"
              />
              {label && (
                <text
                  x={mx} y={my - 7}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="'Syne', sans-serif"
                  fontWeight="700"
                  fill={colors.text}
                  opacity="0.75"
                >
                  {label}
                </text>
              )}
            </g>
          )
        })}

        {/* Nodes */}
        {nodes.map((node, i) => {
          const { x, y } = positions[i]
          const lines = wrapText(node)
          const lineH = 14
          const totalTextH = lines.length * lineH
          const startY = y - totalTextH / 2 + lineH / 2

          return (
            <g key={node}>
              <rect
                x={x - BOX_W / 2}
                y={y - BOX_H / 2}
                width={BOX_W}
                height={BOX_H}
                rx="10"
                fill={colors.node}
                stroke={colors.stroke}
                strokeWidth="1.5"
              />
              {lines.map((line, li) => (
                <text
                  key={li}
                  x={x}
                  y={startY + li * lineH}
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="'Syne', sans-serif"
                  fontWeight="700"
                  fill={colors.text}
                  dominantBaseline="middle"
                >
                  {line}
                </text>
              ))}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

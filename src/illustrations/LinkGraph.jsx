import { motion, useReducedMotion } from 'framer-motion'

// Animated netlinking node graph: outer authority sites feeding a central domain.
const center = { x: 90, y: 60 }
const nodes = [
  { x: 18, y: 22 }, { x: 20, y: 96 }, { x: 90, y: 12 },
  { x: 162, y: 26 }, { x: 165, y: 95 },
]

export default function LinkGraph() {
  const reduce = useReducedMotion()
  return (
    <svg className="link-graph" viewBox="0 0 180 120" aria-hidden="true">
      {nodes.map((n, i) => (
        <g key={i}>
          <line x1={n.x} y1={n.y} x2={center.x} y2={center.y} stroke="rgba(139,92,246,0.25)" strokeWidth="1.5" />
          {!reduce && (
            <motion.circle
              r="2.6" fill="#22D3EE"
              initial={{ cx: n.x, cy: n.y, opacity: 0 }}
              animate={{ cx: center.x, cy: center.y, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
            />
          )}
        </g>
      ))}
      {nodes.map((n, i) => (
        <circle key={'n' + i} cx={n.x} cy={n.y} r="6" fill="rgba(255,255,255,0.06)" stroke="var(--border-strong)" />
      ))}
      <motion.circle
        cx={center.x} cy={center.y} r="14" fill="url(#lg)" stroke="rgba(139,92,246,0.6)"
        animate={reduce ? {} : { scale: [1, 1.08, 1] }}
        transition={reduce ? {} : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: `${center.x}px ${center.y}px` }}
      />
      <defs>
        <radialGradient id="lg">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#4338CA" />
        </radialGradient>
      </defs>
    </svg>
  )
}

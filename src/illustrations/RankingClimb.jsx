import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

// Search results reordering — the tracked site climbs to #1.
const rows = [
  { label: 'votre-site.fr', you: true, from: 3, to: 0 },
  { label: 'concurrent-a.com', you: false, from: 0, to: 1 },
  { label: 'concurrent-b.com', you: false, from: 1, to: 2 },
  { label: 'concurrent-c.com', you: false, from: 2, to: 3 },
]
const ROW_H = 52

export default function RankingClimb() {
  const reduce = useReducedMotion()
  return (
    <div className="rank-climb" aria-hidden="true">
      <div className="rank-head">
        <span className="g-dot r" /><span className="g-dot y" /><span className="g-dot g" />
        <span className="rank-q">« agence seo »</span>
      </div>
      <div className="rank-list" style={{ height: rows.length * ROW_H }}>
        {rows.map((r, i) => (
          <motion.div
            key={r.label}
            className={'rank-row' + (r.you ? ' you' : '')}
            initial={reduce ? false : { top: r.from * ROW_H, opacity: 0 }}
            whileInView={{ top: r.to * ROW_H, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 + i * 0.1 }}
          >
            <span className="rank-pos">{r.to + 1}</span>
            <span className="rank-fav" />
            <span className="rank-label">{r.label}</span>
            {r.you && <span className="rank-up"><ArrowUp size={13} /> #1</span>}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

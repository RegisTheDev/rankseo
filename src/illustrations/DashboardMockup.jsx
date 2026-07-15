import { motion, useReducedMotion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import Counter from '../components/Counter.jsx'

const bars = [22, 34, 30, 48, 60, 55, 76, 100]
const keywords = [
  ['agence seo', 1], ['audit référencement', 2], ['consultant seo b2b', 3],
  ['stratégie netlinking', 4], ['seo e-commerce', 5],
]

// Smooth area-chart path (viewBox 0 0 320 120)
const LINE = 'M0,96 C40,86 60,70 90,72 C120,74 140,44 175,40 C205,37 230,20 265,16 C290,13 305,10 320,8'
const AREA = LINE + ' L320,120 L0,120 Z'

export default function DashboardMockup() {
  const reduce = useReducedMotion()
  return (
    <div className="dash panel">
      <div className="dash-glow" aria-hidden="true" />
      <div className="dash-badges" aria-hidden="true">
        <motion.span
          className="fbadge fb1"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          animate={reduce ? {} : { y: [0, -6, 0] }}
          {...(!reduce && { transition: { y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }, delay: 0.5 } })}
        >
          <TrendingUp size={15} /> +214 % de trafic
        </motion.span>
        <motion.span
          className="fbadge fb2"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          animate={reduce ? {} : { y: [0, 7, 0] }}
          transition={reduce ? {} : { y: { duration: 5, repeat: Infinity, ease: 'easeInOut' }, delay: 0.7 }}
        >
          340 mots-clés top 3
        </motion.span>
      </div>

      <div className="dash-dots" aria-hidden="true"><span /><span /><span /></div>

      <div className="dash-grid">
        <div className="dash-card">
          <h4>Trafic organique</h4>
          <div className="dash-big gtext"><Counter to={48920} sep /></div>
          <div className="dash-delta"><TrendingUp size={14} /> +214 % sur 6 mois</div>

          <svg className="dash-chart" viewBox="0 0 320 120" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(34,211,238,0.35)" />
                <stop offset="100%" stopColor="rgba(34,211,238,0)" />
              </linearGradient>
              <linearGradient id="stroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
            <motion.path
              d={AREA} fill="url(#area)"
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.8 }}
            />
            <motion.path
              d={LINE} fill="none" stroke="url(#stroke)" strokeWidth="2.5"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            />
          </svg>

          <div className="dash-bars" aria-hidden="true">
            {bars.map((h, i) => (
              <motion.i
                key={i}
                initial={reduce ? false : { height: '6%' }}
                whileInView={{ height: h + '%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.06 }}
              />
            ))}
          </div>
        </div>

        <div className="dash-card">
          <h4>Mots-clés en page 1</h4>
          <ul className="dash-rows">
            {keywords.map(([kw, pos], i) => (
              <motion.li
                key={kw}
                initial={reduce ? false : { opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.08 }}
              >
                <span className="kw">{kw}</span>
                <span className="pos">#{pos}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

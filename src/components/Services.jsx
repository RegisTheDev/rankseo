import Reveal from './Reveal.jsx'
import TiltCard from './TiltCard.jsx'
import LinkGraph from '../illustrations/LinkGraph.jsx'
import { services } from '../data.js'
import { Search, Gauge, PenLine, Link2, MapPin, BarChart3 } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

const ICONS = { Search, Gauge, PenLine, Link2, MapPin, BarChart3 }

function AuditBars() {
  const reduce = useReducedMotion()
  const hs = [40, 65, 50, 80, 95, 70, 100]
  return (
    <div className="svc-bars" aria-hidden="true">
      {hs.map((h, i) => (
        <motion.i
          key={i}
          initial={reduce ? false : { height: '10%' }}
          whileInView={{ height: h + '%' }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
        />
      ))}
    </div>
  )
}

export default function Services() {
  return (
    <section className="section cv" id="services">
      <div className="container">
        <Reveal className="section-head">
          <span className="pill">Nos services</span>
          <h2>Tout le SEO, <span className="gtext">un seul partenaire</span></h2>
          <p>Une approche complète et sur-mesure pour activer chaque levier du référencement naturel.</p>
        </Reveal>

        <div className="bento">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon]
            return (
              <Reveal key={s.key} delay={(i % 3) * 0.08} className={`cell-wrap ${s.span}`}>
                <TiltCard className="cell panel">
                  <div className="cell-body">
                    <div className="ic"><Icon size={22} /></div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                  {s.key === 'audit' && <AuditBars />}
                  {s.key === 'links' && <LinkGraph />}
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

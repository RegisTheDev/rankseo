import Reveal from './Reveal.jsx'
import { steps } from '../data.js'
import { Telescope, Wrench, Network, Rocket } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

const ICONS = { Telescope, Wrench, Network, Rocket }

export default function Process() {
  const reduce = useReducedMotion()
  return (
    <section className="section cv" id="process">
      <div className="container">
        <Reveal className="section-head">
          <span className="pill">Notre méthode</span>
          <h2>Un process éprouvé en <span className="gtext">4 étapes</span></h2>
          <p>Transparent, structuré, pensé pour délivrer des résultats dès les premiers mois.</p>
        </Reveal>

        <div className="steps">
          <div className="steps-line" aria-hidden="true">
            <motion.span
              className="steps-line-fill"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          {steps.map((s, i) => {
            const Icon = ICONS[s.icon]
            return (
              <Reveal key={s.n} delay={i * 0.12} className="step">
                <div className="step-node"><Icon size={20} /></div>
                <div className="step-n gtext">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import DashboardMockup from '../illustrations/DashboardMockup.jsx'

const reveal = (delay) => ({
  initial: { opacity: 0, y: 34 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay },
})

export default function Hero() {
  const heroRef = useRef(null)
  const spotRef = useRef(null)
  const reduce = useReducedMotion()

  const onMove = (e) => {
    if (reduce || !spotRef.current || !heroRef.current) return
    const r = heroRef.current.getBoundingClientRect()
    spotRef.current.style.setProperty('--mx', e.clientX - r.left + 'px')
    spotRef.current.style.setProperty('--my', e.clientY - r.top + 'px')
  }

  const R = reduce ? {} : reveal
  return (
    <section className="hero" id="top" ref={heroRef} onPointerMove={onMove}>
      <div className="spotlight" ref={spotRef} aria-hidden="true" />
      <div className="container">
        <motion.span className="pill" {...(reduce ? {} : reveal(0))}>
          <span className="live" /> Agence SEO nouvelle génération
        </motion.span>
        <motion.h1 {...(reduce ? {} : reveal(0.08))}>
          Propulsez votre trafic <span className="gtext">en orbite</span>.
        </motion.h1>
        <motion.p className="lead" {...(reduce ? {} : reveal(0.16))}>
          On transforme votre site en machine à générer un trafic qualifié : audit
          technique chirurgical, contenus qui rankent, netlinking premium et reporting
          100 % transparent. Des résultats mesurables, sans jargon.
        </motion.p>
        <motion.div className="hero-actions" {...(reduce ? {} : reveal(0.24))}>
          <a href="#contact" className="btn btn-primary btn-lg">
            Obtenir mon audit gratuit <ArrowRight size={18} />
          </a>
          <a href="#resultats" className="btn btn-glass btn-lg">Voir nos résultats</a>
        </motion.div>
        <motion.div className="hero-trust" {...(reduce ? {} : reveal(0.32))}>
          <div className="avatars" aria-hidden="true">
            {['CM', 'TL', 'SB', 'MK'].map((a) => <span key={a}>{a}</span>)}
          </div>
          <span className="stars">★★★★★</span>
          <span><strong style={{ color: 'var(--text)' }}>4,9/5</strong> · 120+ entreprises accompagnées</span>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduce ? false : { opacity: 0, y: 50 }}
          animate={reduce ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          <DashboardMockup />
        </motion.div>
      </div>
    </section>
  )
}

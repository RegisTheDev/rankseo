import Reveal from './Reveal.jsx'
import { plans } from '../data.js'
import { Check } from 'lucide-react'

export default function Pricing() {
  return (
    <section className="section cv" id="tarifs">
      <div className="container">
        <Reveal className="section-head">
          <span className="pill">Tarifs</span>
          <h2>Des formules claires, <span className="gtext">sans surprise</span></h2>
          <p>Choisissez votre niveau d'accompagnement. Sans engagement, résiliable à tout moment.</p>
        </Reveal>

        <div className="price-grid">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1} className={`price panel ${p.featured ? 'featured' : ''}`}>
              {p.featured && <span className="price-badge">Le plus populaire</span>}
              <h3>{p.name}</h3>
              <p className="desc">{p.desc}</p>
              <div className={`amount ${p.featured ? 'gtext' : ''}`}>
                {p.price}<small>{p.period}</small>
              </div>
              <ul>
                {p.features.map((f) => (
                  <li key={f}><span className="tick"><Check size={16} strokeWidth={3} /></span>{f}</li>
                ))}
              </ul>
              <a href="#contact" className={`btn ${p.featured ? 'btn-primary' : 'btn-glass'}`}>{p.cta}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

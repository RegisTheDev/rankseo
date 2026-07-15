import Reveal from './Reveal.jsx'
import RankingClimb from '../illustrations/RankingClimb.jsx'
import { ArrowRight, Check } from 'lucide-react'

const points = [
  "Une stratégie alignée sur votre chiffre d'affaires, pas sur des métriques de vanité.",
  'Des reportings qui relient positions, trafic et conversions réelles.',
  'Un interlocuteur dédié, expert, joignable — jamais un simple ticket.',
  'Sans engagement : on vous garde par les résultats, pas par un contrat.',
]

export default function Results() {
  return (
    <section className="section cv" id="resultats">
      <div className="container">
        <div className="split">
          <Reveal>
            <span className="pill">Des résultats concrets</span>
            <h2 className="split-title">Un trafic qui se transforme en <span className="gtext">clients</span></h2>
            <p className="split-lead">
              Le SEO ne se limite pas aux positions. Notre obsession : générer un trafic
              qualifié qui remplit votre pipeline commercial.
            </p>
            <ul className="checklist">
              {points.map((p) => (
                <li key={p}><span className="tick"><Check size={14} strokeWidth={3} /></span>{p}</li>
              ))}
            </ul>
            <a href="#contact" className="btn btn-primary btn-lg checklist-cta">
              Parler à un expert <ArrowRight size={18} />
            </a>
          </Reveal>

          <Reveal delay={0.1} className="results-visual">
            <RankingClimb />
            <blockquote className="mini-quote panel">
              <span className="stars">★★★★★</span>
              <p>« En 8 mois, Rank a multiplié notre trafic organique par 3 et généré 40 % de nos leads inbound. »</p>
              <footer><span className="avatar">CM</span> <span><strong>Camille Moreau</strong><small>Head of Growth, Northwind</small></span></footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

import Reveal from './Reveal.jsx'
import TiltCard from './TiltCard.jsx'
import { testimonials } from '../data.js'

export default function Testimonials() {
  return (
    <section className="section cv">
      <div className="container">
        <Reveal className="section-head">
          <span className="pill">Témoignages</span>
          <h2>Ce que disent <span className="gtext">nos clients</span></h2>
          <p>Des équipes qui ont fait du SEO leur premier levier d'acquisition.</p>
        </Reveal>

        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1} className="testi-wrap">
              <TiltCard className="testi panel" max={5}>
                <div className="stars">★★★★★</div>
                <p>« {t.quote} »</p>
                <div className="quote-author">
                  <span className="avatar" aria-hidden="true">{t.initials}</span>
                  <span className="who"><strong>{t.name}</strong><span>{t.role}</span></span>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

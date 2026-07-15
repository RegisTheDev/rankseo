import Reveal from './Reveal.jsx'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="section cv" id="contact">
      <div className="container">
        <Reveal className="cta-final panel">
          <span className="pill"><span className="live" /> Prêt à décoller ?</span>
          <h2>Recevez votre <span className="gtext">audit SEO gratuit</span></h2>
          <p>30 minutes pour identifier vos opportunités de croissance les plus rentables. Sans engagement, sans blabla.</p>
          <div className="hero-actions">
            <a href="mailto:hello@rank.agency" className="btn btn-primary btn-lg">
              Réserver mon audit gratuit <ArrowRight size={18} />
            </a>
            <a href="#services" className="btn btn-glass btn-lg">Découvrir nos services</a>
          </div>
          <p className="cta-fine">Réponse sous 24 h · Aucune carte bancaire requise</p>
        </Reveal>
      </div>
    </section>
  )
}

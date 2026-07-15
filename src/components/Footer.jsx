import { BarChart3 } from 'lucide-react'

const cols = [
  ['Services', [['#services', 'Audit SEO'], ['#services', 'SEO technique'], ['#services', 'Netlinking'], ['#services', 'SEO local']]],
  ['Entreprise', [['#resultats', 'Résultats'], ['#tarifs', 'Tarifs'], ['#faq', 'FAQ'], ['#contact', 'Contact']]],
  ['Légal', [['#', 'Mentions légales'], ['#', 'Confidentialité'], ['#', 'CGV']]],
]

export default function Footer() {
  return (
    <footer className="cv">
      <div className="container">
        <div className="foot-grid">
          <div className="foot-about">
            <a href="#top" className="logo">
              <span className="logo-mark" aria-hidden="true"><BarChart3 size={18} color="#fff" /></span>
              Rank
            </a>
            <p>L'agence SEO qui transforme votre visibilité en croissance mesurable.</p>
          </div>
          {cols.map(([title, links]) => (
            <div key={title}>
              <h5>{title}</h5>
              <ul>
                {links.map(([href, label], i) => <li key={i}><a href={href}>{label}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="foot-bottom">
          <span>© 2026 Rank Agency. Tous droits réservés.</span>
          <span>Conçu avec exigence à Paris</span>
        </div>
      </div>
    </footer>
  )
}

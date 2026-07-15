import { useEffect, useState } from 'react'
import { BarChart3, Menu } from 'lucide-react'

const links = [
  ['#services', 'Services'], ['#process', 'Méthode'],
  ['#resultats', 'Résultats'], ['#tarifs', 'Tarifs'], ['#faq', 'FAQ'],
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="container">
        <div className="bar">
          <a href="#top" className="logo">
            <span className="logo-mark" aria-hidden="true"><BarChart3 size={18} color="#fff" /></span>
            Rank
          </a>
          <nav className="nav-links" aria-label="Navigation principale">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="link">{label}</a>
            ))}
          </nav>
          <div className="nav-cta">
            <a href="#tarifs" className="btn btn-glass btn-sm nav-login">Connexion</a>
            <a href="#contact" className="btn btn-primary btn-sm">Audit gratuit</a>
            <button className="menu-toggle" aria-label="Menu"><Menu size={22} /></button>
          </div>
        </div>
      </div>
    </header>
  )
}

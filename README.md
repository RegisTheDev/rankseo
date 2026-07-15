# Rank — Landing page agence SEO

Landing page premium (React + Vite) pour une agence SEO fictive « Rank ».
DA sombre cinématique : glassmorphism, fonds aurora animés, curseur custom,
illustrations SVG animées et micro-interactions, le tout pensé pour la performance
et l'accessibilité (`prefers-reduced-motion` respecté).

## Stack

- **React 18** + **Vite 5**
- **Framer Motion** — animations (reveals `whileInView`, compteurs, illustrations)
- **lucide-react** — icônes
- **simple-icons** — logos de marques

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # génère dist/
npm run preview    # sert le build de production
```

## Captures

```bash
npm run dev                 # dans un terminal
node scripts/shots.mjs      # génère screenshots/ (desktop + mobile)
```

## Structure

```
src/
 ├─ components/     Header, Hero, Logos, Stats, Services, Process,
 │                  Results, Testimonials, Pricing, FAQ, CTA, Footer,
 │                  Background, Cursor, Reveal, Counter, TiltCard
 ├─ illustrations/  DashboardMockup, LinkGraph, RankingClimb
 ├─ data.js         contenu éditable (services, tarifs, FAQ, logos…)
 ├─ index.css       tokens de design + base
 └─ components.css   styles des composants
legacy/             ancienne version HTML statique (référence)
scripts/shots.mjs   capture d'écran Playwright
```

## Personnalisation

Le contenu (offres, tarifs, témoignages, FAQ, logos clients) se modifie dans
`src/data.js`. Les couleurs et la typographie sont centralisées dans les tokens
CSS en haut de `src/index.css`.

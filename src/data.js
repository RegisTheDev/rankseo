import {
  siVercel, siStripe, siNotion, siFramer, siLinear,
  siZapier, siLoom, siShopify, siSlack, siFigma,
} from 'simple-icons'

// Real brand SVGs (placeholders — swap for your actual client logos).
export const logos = [
  siVercel, siStripe, siNotion, siFramer, siLinear,
  siZapier, siLoom, siShopify, siSlack, siFigma,
].map((i) => ({ title: i.title, path: i.path, hex: '#' + i.hex }))

export const stats = [
  { to: 187, prefix: '+', suffix: ' %', label: 'Trafic organique moyen à 6 mois' },
  { to: 120, suffix: '+', label: 'Entreprises accompagnées' },
  { to: 4.3, dec: 1, suffix: ' M', label: 'Visiteurs générés en 2025' },
  { to: 92, suffix: ' %', label: 'De clients renouvellent' },
]

export const services = [
  {
    key: 'audit', span: 'feature', icon: 'Search',
    title: 'Audit SEO complet',
    desc: "Analyse technique, sémantique et concurrentielle pour révéler chaque frein et chaque opportunité de croissance cachée.",
  },
  {
    key: 'tech', span: 'reg', icon: 'Gauge',
    title: 'SEO technique',
    desc: 'Core Web Vitals, indexation, données structurées, maillage : un socle irréprochable.',
  },
  {
    key: 'content', span: 'reg', icon: 'PenLine',
    title: 'Contenu & rédaction',
    desc: "Des contenus qui répondent à l'intention de recherche et installent votre autorité.",
  },
  {
    key: 'links', span: 'feature', icon: 'Link2',
    title: 'Netlinking premium',
    desc: 'Des backlinks à forte autorité, thématisés et durables, pour propulser votre domaine.',
  },
  {
    key: 'local', span: 'reg', icon: 'MapPin',
    title: 'SEO local',
    desc: 'Google Business, citations et avis pour dominer votre zone géographique.',
  },
  {
    key: 'report', span: 'reg', icon: 'BarChart3',
    title: 'Suivi & reporting',
    desc: 'Un dashboard clair : positions, trafic, conversions. Vous savez où va chaque euro.',
  },
]

export const steps = [
  { n: '01', icon: 'Telescope', title: 'Audit & stratégie', desc: 'On analyse votre site, votre marché et vos concurrents pour bâtir une feuille de route priorisée.' },
  { n: '02', icon: 'Wrench', title: 'Optimisation', desc: 'Corrections techniques, optimisation on-page et création de contenus à fort potentiel.' },
  { n: '03', icon: 'Network', title: 'Autorité', desc: 'Campagne de netlinking et de relations presse pour asseoir votre autorité de domaine.' },
  { n: '04', icon: 'Rocket', title: 'Croissance', desc: 'Mesure, itération et scaling des leviers qui performent, mois après mois.' },
]

export const testimonials = [
  { initials: 'TL', name: 'Thomas Laurent', role: 'CEO, Vertex Industries', quote: "Enfin une agence qui parle résultats et pas jargon. Nos positions ont grimpé et surtout, les demandes de devis ont suivi." },
  { initials: 'SB', name: 'Sarah Benali', role: 'CMO, Lumen Studio', quote: "Le reporting mensuel est limpide. Je sais exactement ce qui est fait et pourquoi. Un vrai partenaire de croissance." },
  { initials: 'MK', name: 'Mehdi Kaci', role: 'Fondateur, Cobalt Store', quote: "+200 % de trafic sur nos pages produits en un an. Notre coût d'acquisition a chuté, la rentabilité a décollé." },
]

export const plans = [
  {
    name: 'Starter', desc: 'Pour lancer votre référencement sur des bases saines.',
    price: '890 €', period: ' / mois', featured: false, cta: 'Choisir Starter',
    features: ['Audit technique initial', 'Optimisation on-page', '2 contenus optimisés / mois', 'Reporting mensuel'],
  },
  {
    name: 'Growth', desc: 'Pour accélérer et dominer votre marché.',
    price: '1 890 €', period: ' / mois', featured: true, cta: 'Choisir Growth',
    features: ['Tout Starter, plus :', '5 contenus optimisés / mois', 'Netlinking premium (4 liens/mois)', 'Interlocuteur dédié', 'Point stratégique bi-mensuel'],
  },
  {
    name: 'Scale', desc: 'Pour les leaders qui visent la première place.',
    price: 'Sur devis', period: '', featured: false, cta: 'Nous contacter',
    features: ['Tout Growth, plus :', 'Contenus & netlinking illimités*', 'Stratégie digitale PR', 'Équipe dédiée & SLA'],
  },
]

export const faqs = [
  { q: "En combien de temps voit-on des résultats ?", a: "Les premiers gains techniques et de positionnement apparaissent généralement entre 6 et 12 semaines. Le SEO est un investissement de fond : les résultats les plus significatifs se construisent sur 4 à 6 mois, puis composent dans le temps." },
  { q: "Y a-t-il un engagement de durée ?", a: "Non. Toutes nos formules sont sans engagement et résiliables à tout moment avec un préavis de 30 jours. Nous préférons vous garder par la qualité de nos résultats." },
  { q: "Travaillez-vous avec mon secteur d'activité ?", a: "Nous accompagnons aussi bien des SaaS B2B que des e-commerces, des sites de services locaux ou des marques établies. Lors de l'audit gratuit, nous validons ensemble le potentiel SEO de votre marché." },
  { q: "Comment mesurez-vous le retour sur investissement ?", a: "Nous relions les positions et le trafic organique à vos conversions réelles (leads, ventes, chiffre d'affaires) via un tableau de bord dédié. Chaque mois, vous voyez précisément ce que le SEO rapporte." },
  { q: "Que comprend l'audit gratuit ?", a: "Un diagnostic technique de votre site, une analyse de vos positions actuelles, un aperçu concurrentiel et 3 recommandations prioritaires — présentés lors d'un appel de 30 minutes, sans aucun engagement." },
]

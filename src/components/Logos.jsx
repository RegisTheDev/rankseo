import { logos } from '../data.js'

function LogoItem({ l }) {
  return (
    <span className="m-logo" style={{ '--brand': l.hex }} title={l.title}>
      <svg role="img" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d={l.path} />
      </svg>
      {l.title}
    </span>
  )
}

export default function Logos() {
  const loop = [...logos, ...logos] // duplicate for seamless marquee
  return (
    <div className="marquee-wrap cv">
      <div className="container"><p>Ils grimpent avec nous</p></div>
      <div className="marquee-mask">
        <div className="marquee">
          {loop.map((l, i) => <LogoItem key={i} l={l} />)}
        </div>
      </div>
    </div>
  )
}

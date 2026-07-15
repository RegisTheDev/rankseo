import Reveal from './Reveal.jsx'
import Counter from './Counter.jsx'
import { stats } from '../data.js'

export default function Stats() {
  return (
    <section className="section cv">
      <div className="container">
        <div className="stats-grid panel">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="stat">
              <div className="num gtext">
                <Counter to={s.to} dec={s.dec} prefix={s.prefix} suffix={s.suffix} sep={s.dec ? false : s.to > 999} />
              </div>
              <div className="label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

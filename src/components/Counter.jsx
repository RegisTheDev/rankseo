import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

function format(value, { dec = 0, prefix = '', suffix = '', sep = false }) {
  let s
  if (sep) s = Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  else s = value.toFixed(dec).replace('.', ',')
  return prefix + s + suffix
}

export default function Counter({ to, dec = 0, prefix = '', suffix = '', sep = false, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(format(0, { dec, prefix, suffix, sep }))

  useEffect(() => {
    if (!inView) return
    if (reduce) { setDisplay(format(to, { dec, prefix, suffix, sep })); return }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(format(v, { dec, prefix, suffix, sep })),
    })
    return () => controls.stop()
  }, [inView, to, dec, prefix, suffix, sep, reduce])

  return <span ref={ref} className={className}>{display}</span>
}

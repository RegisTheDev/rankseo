import { useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function TiltCard({ className = '', children, max = 7, glow = true }) {
  const ref = useRef(null)
  const glowRef = useRef(null)
  const reduce = useReducedMotion()
  const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

  const onMove = (e) => {
    if (reduce || !canHover || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ref.current.style.transform =
      `perspective(900px) rotateY(${(px - 0.5) * max}deg) rotateX(${(0.5 - py) * max}deg) translateY(-4px)`
    if (glowRef.current) {
      glowRef.current.style.setProperty('--gx', px * 100 + '%')
      glowRef.current.style.setProperty('--gy', py * 100 + '%')
    }
  }
  const onLeave = () => { if (ref.current) ref.current.style.transform = '' }

  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {glow && <span ref={glowRef} className="tilt-glow" aria-hidden="true" />}
      {children}
    </div>
  )
}

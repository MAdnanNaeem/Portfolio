import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, animate } from 'framer-motion'

export default function AnimatedCounter({ value, duration = 1.4 }) {
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : 0
  const suffix = match ? match[2] : ''

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const count = useMotionValue(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(count, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix
      },
    })
    return () => controls.stop()
  }, [isInView, target, suffix, duration, count])

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  )
}

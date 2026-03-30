import { useEffect, useRef, useState } from 'react'

/**
 * Animates a number from 0 → end when the ref element enters the viewport.
 * @param {number} end        Final value
 * @param {number} decimals   Decimal places (0 for integers)
 * @param {number} duration   Animation duration in ms
 */
export default function useCounter(end, decimals = 0, duration = 1800) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          let startTime = null
          const step = (ts) => {
            if (!startTime) startTime = ts
            const progress = Math.min((ts - startTime) / duration, 1)
            const ease = 1 - Math.pow(1 - progress, 4)
            const current = end * ease
            setValue(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.round(current))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, decimals, duration])

  return { value, ref }
}

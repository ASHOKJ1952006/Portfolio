import { useEffect } from 'react'

/**
 * Observes all .sr elements and adds .in when they enter the viewport.
 * Call once at App level.
 */
export default function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('in')
        })
      },
      { threshold: 0.08 }
    )
    const els = document.querySelectorAll('.sr')
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

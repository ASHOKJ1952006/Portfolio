import { useEffect, useRef } from 'react'
import styles from './Cursor.module.css'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ mx: 0, my: 0, rx: 0, ry: 0 })

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current

    const onMove = (e) => {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
      dot.style.left = e.clientX + 'px'
      dot.style.top  = e.clientY + 'px'
    }
    document.addEventListener('mousemove', onMove)

    let rafId
    const animate = () => {
      pos.current.rx += (pos.current.mx - pos.current.rx) * 0.1
      pos.current.ry += (pos.current.my - pos.current.ry) * 0.1
      ring.style.left = pos.current.rx + 'px'
      ring.style.top  = pos.current.ry + 'px'
      rafId = requestAnimationFrame(animate)
    }
    animate()

    const grow = () => {
      ring.style.width  = '60px'
      ring.style.height = '60px'
      ring.style.borderColor = 'var(--gold)'
    }
    const shrink = () => {
      ring.style.width  = '40px'
      ring.style.height = '40px'
      ring.style.borderColor = 'rgba(212,168,83,0.5)'
    }
    document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className={styles.dot}  />
      <div ref={ringRef} className={styles.ring} />
    </>
  )
}

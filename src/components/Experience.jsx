import { useEffect, useRef } from 'react'
import { experience } from '../data/portfolioData'
import styles from './Experience.module.css'

const ROMAN = ['I', 'II', 'III', 'IV', 'V']

function ExpCard({ exp, index }) {
  const cardRef = useRef(null)
  const isEven  = index % 2 === 0

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add(styles.visible) },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className={`${styles.card} ${isEven ? styles.cardLeft : styles.cardRight}`}
    >
      {/* Huge watermark Roman numeral */}
      <div className={styles.roman}>{ROMAN[index]}</div>

      {/* Period badge floating top */}
      <div className={styles.periodBadge}>
        <span className={styles.periodDot} />
        {exp.period}
      </div>

      {/* Top accent slash */}
      <div className={styles.slash}>/</div>

      {/* Company name */}
      <h3 className={styles.company}>{exp.company}</h3>

      {/* Role */}
      <div className={styles.role}>{exp.role}</div>

      {/* Divider */}
      <div className={styles.divider}>
        <div className={styles.dividerLine} />
        <div className={styles.dividerDiamond} />
        <div className={styles.dividerLine} />
      </div>

      {/* Points */}
      <ul className={styles.points}>
        {exp.points.map((pt, j) => (
          <li key={j} className={styles.point}>
            <span className={styles.pointArrow}>
              <svg width="28" height="10" viewBox="0 0 28 10" fill="none">
                <line x1="0" y1="5" x2="20" y2="5" stroke="currentColor" strokeWidth="1"/>
                <polyline points="15,1 21,5 15,9" stroke="currentColor" strokeWidth="1" fill="none"/>
              </svg>
            </span>
            <span>{pt}</span>
          </li>
        ))}
      </ul>

      {/* Corner ornament */}
      <div className={styles.cornerTL} />
      <div className={styles.cornerBR} />
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <p className="s-label sr">03 · Experience</p>
        <h2 className="s-title sr">Work <span>Journey</span></h2>
      </div>

      {/* Full-width track */}
      <div className={styles.track}>

        {/* SVG curved path connector — runs behind all cards */}
        <svg
          className={styles.pathSvg}
          viewBox="0 0 1200 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="#d4a853" stopOpacity="0.6" />
              <stop offset="50%"  stopColor="#d4a853" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#d4a853" stopOpacity="0.05" />
            </linearGradient>
            <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <polyline points="0,0 6,3 0,6" stroke="#d4a853" strokeWidth="1" fill="none" opacity="0.7"/>
            </marker>
          </defs>
          {/* Main serpentine path */}
          <path
            className={styles.pathLine}
            d="M 600,0 C 600,60 900,100 900,180 C 900,260 300,300 300,380 C 300,460 900,500 900,580 C 900,660 300,700 300,780 C 300,840 600,880 600,900"
            stroke="url(#pathGrad)"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="8 6"
            markerMid="url(#arr)"
          />
          {/* Crosshair nodes at each card position */}
          {[180, 380, 580].map((y, i) => (
            <g key={i} transform={`translate(${i % 2 === 0 ? 900 : 300}, ${y})`}>
              <circle r="5" fill="#d4a853" fillOpacity="0.15" stroke="#d4a853" strokeWidth="1" strokeOpacity="0.6"/>
              <line x1="-14" y1="0" x2="14" y2="0" stroke="#d4a853" strokeWidth="0.5" strokeOpacity="0.4"/>
              <line x1="0" y1="-14" x2="0" y2="14" stroke="#d4a853" strokeWidth="0.5" strokeOpacity="0.4"/>
            </g>
          ))}
        </svg>

        {/* Cards */}
        <div className={styles.cards}>
          {experience.map((exp, i) => (
            <ExpCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>

        {/* Bottom arrow terminus */}
        <div className={styles.terminus}>
          <svg width="24" height="40" viewBox="0 0 24 40" fill="none" aria-hidden="true">
            <line x1="12" y1="0" x2="12" y2="32" stroke="#d4a853" strokeWidth="1" strokeOpacity="0.5"/>
            <polyline points="4,24 12,36 20,24" stroke="#d4a853" strokeWidth="1" fill="none" strokeOpacity="0.5"/>
          </svg>
          <span className={styles.terminusLabel}>More to come</span>
        </div>
      </div>
    </section>
  )
}
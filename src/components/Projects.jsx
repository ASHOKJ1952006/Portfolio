import { useState, useRef, useCallback } from 'react'
import { projects } from '../data/portfolioData'
import styles from './Projects.module.css'

// ── Carousel inside each tile ──────────────────────────────
function ProjectCarousel({ images, name }) {
  const [active, setActive] = useState(0)
  const timerRef = useRef(null)

  // Start auto-play on mouse enter
  const startCarousel = useCallback(() => {
    timerRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % images.length)
    }, 900)
  }, [images.length])

  // Stop on mouse leave, reset to first
  const stopCarousel = useCallback(() => {
    clearInterval(timerRef.current)
    setActive(0)
  }, [])

  return (
    <div
      className={styles.carousel}
      onMouseEnter={startCarousel}
      onMouseLeave={stopCarousel}
    >
      {/* Images stack */}
      {images.map((src, i) => (
        <div
          key={i}
          className={`${styles.slide} ${i === active ? styles.slideActive : ''}`}
        >
          <img src={src} alt={`${name} screenshot ${i + 1}`} className={styles.slideImg} />
        </div>
      ))}

      {/* Dot indicators */}
      <div className={styles.dots}>
        {images.map((_, i) => (
          <span
            key={i}
            className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
          />
        ))}
      </div>

      {/* Overlay gradient */}
      <div className={styles.slideOverlay} />
    </div>
  )
}

// ── Single project card ────────────────────────────────────
function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <article
      className={`${styles.card} sr ${index > 0 ? 'd' + Math.min(index, 4) : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor
    >
      {/* ── Image carousel top half ── */}
      <div className={styles.imageWrap}>
        <ProjectCarousel images={project.images} name={project.name} />

        {/* Index badge */}
        <div className={styles.badge}>{project.number}</div>

        {/* Status tag */}
        {project.status && (
          <div className={`${styles.status} ${project.status === 'Live' ? styles.statusLive : styles.statusDev}`}>
            <span className={styles.statusDot} />
            {project.status}
          </div>
        )}
      </div>

      {/* ── Info bottom half ── */}
      <div className={styles.info}>
        {/* Tech stack */}
        <div className={styles.techRow}>
          {project.tech.map(t => (
            <span key={t} className={styles.tech}>{t}</span>
          ))}
        </div>

        {/* Title + date */}
        <div className={styles.titleRow}>
          <h3 className={styles.name}>{project.name}</h3>
          <span className={styles.period}>{project.period}</span>
        </div>

        {/* Description */}
        <p className={styles.desc}>{project.desc}</p>

        {/* Footer */}
        <div className={styles.footer}>
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className={styles.repoLink}
              onClick={e => e.stopPropagation()}
            >
              <span className={styles.repoIcon}>⌥</span>
              View Repository
              <span className={styles.arrow}>↗</span>
            </a>
          ) : (
            <span className={styles.noLink}>Design Project</span>
          )}

          {/* Hover cue */}
          <span className={styles.hoverCue}>
            {hovered ? 'Images cycling ↻' : 'Hover to preview'}
          </span>
        </div>
      </div>
    </article>
  )
}

// ── Section ────────────────────────────────────────────────
export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <p className="s-label sr">04 · Projects</p>
        <h2 className="s-title sr">Featured <span>Builds</span></h2>

        <div className={styles.grid}>
          {projects.map((p, i) => (
            <ProjectCard key={p.number} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
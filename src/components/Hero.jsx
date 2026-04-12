import { personal, stats } from '../data/portfolioData'
import useCounter from '../hooks/useCounter'
import styles from './Hero.module.css'

function StatItem({ value = 0, suffix = '', decimals = 0, label }) {
  const { value: count, ref } = useCounter(value, decimals)
  return (
    <div ref={ref} className={styles.stat}>
      <div className={styles.statVal}>
        {decimals > 0 ? Number(count).toFixed(decimals) : Math.floor(count)}{suffix}
      </div>
      <div className={styles.statLbl}>{label}</div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>

      {/* Grid */}
      <div className={styles.grid} />

      {/* Ambient glow */}
      <div className={styles.glow} />

      <div className={styles.content}>

        {/* ══ LEFT — Main content ══ */}
        <div className={styles.left}>

          <p className={styles.eyebrow}>
            {personal?.tagline || 'Full Stack Developer · UI/UX · Hackathon Champion'}
          </p>

          <h1 className={styles.name}>
            <span className={styles.line1}>{personal?.name || 'Ashok'}</span>
            <span className={styles.line2}>{personal?.surname || 'Jayaraj'}</span>
          </h1>

          <p className={styles.role}>
            {personal?.role || 'Software Developer · CSE Student · Builder'}
          </p>

          <p className={styles.desc}>
            Crafting reliable, user-centric web applications with MERN Stack &amp; Spring Boot.
            From wireframes to production — bridging design and engineering.
          </p>

          <div className={styles.btns}>
            <a href="#projects" className="btn-gold">Explore Work</a>
            <a href="#contact"  className="btn-ghost">Let's Talk</a>
          </div>

          <div className={styles.stats}>
            {stats?.map((s, i) => (
              <StatItem key={i} {...s} />
            ))}
          </div>

        </div>

        {/* ══ RIGHT — Badge visual ══ */}
        <div className={styles.right}>
          <div className={styles.badgeCard}>

            {/* Outer dashed orbit ring */}
            <div className={styles.orbit2}>
              <div className={styles.orbitDot2} />
            </div>

            {/* Inner spinning orbit */}
            <div className={styles.orbit}>
              <div className={styles.orbitDot} />
            </div>

            {/* Frosted glass disk */}
            <div className={styles.badgeInner}>
              <div className={styles.badgeInitials}>
                {personal?.initials || 'AJ'}
              </div>
              <div className={styles.badgeDivider} />
              <div className={styles.badgeRole}>Full Stack Dev</div>
              <div className={styles.badgeStack}>
                {['MERN', 'Spring Boot', 'UI/UX', 'Java', 'Figma'].map((t) => (
                  <span key={t} className={styles.badgePill}>{t}</span>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Scroll line */}
      <div className={styles.scroll}>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}
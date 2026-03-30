import { personal, stats } from '../data/portfolioData'
import useCounter from '../hooks/useCounter'
import styles from './Hero.module.css'

function StatItem({ value = 0, suffix = '', decimals = 0, label }) {
  const { value: count, ref } = useCounter(value, decimals)

  return (
    <div ref={ref} className={styles.stat}>
      <div className={styles.statVal}>
        {decimals > 0 ? Number(count).toFixed(decimals) : Math.floor(count)}
        {suffix}
      </div>
      <div className={styles.statLbl}>{label}</div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      
      {/* Grid overlay */}
      <div className={styles.grid} />

      {/* Glow */}
      <div className={styles.glow} />

      <div className={styles.content}>

        {/* LEFT */}
        <div className={styles.left}>
          <p className={styles.eyebrow}>
            {personal?.tagline || "Full Stack Developer"}
          </p>

          <h1 className={styles.name}>
            <span className={styles.line1}>
              {personal?.name || "Ashok"}
            </span>
            <span className={styles.line2}>
              {personal?.surname || "J"}
            </span>
          </h1>

          <p className={styles.role}>
            {personal?.role || "Full Stack Developer"}
          </p>

          <p className={styles.desc}>
            Crafting reliable, user-centric web applications with MERN Stack & Spring Boot.
            From wireframes to production — bridging design and engineering.
          </p>

          <div className={styles.btns}>
            <a href="#projects" className="btn-gold">Explore Work</a>
            <a href="#contact" className="btn-ghost">Let's Talk</a>
          </div>

          <div className={styles.stats}>
            {stats?.map((s, i) => (
              <StatItem key={i} {...s} />
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className={styles.right}>
          <div className={styles.badgeCard}>

            <div className={styles.orbit2}>
              <div className={styles.orbitDot2} />
            </div>

            <div className={styles.orbit}>
              <div className={styles.orbitDot} />
            </div>

            <div className={styles.badgeInner}>
              <div className={styles.badgeInitials}>
                {personal?.initials || "AJ"}
              </div>

              <div className={styles.badgeDivider} />

              <div className={styles.badgeRole}>
                Full Stack Dev
              </div>

              <div className={styles.badgeStack}>
                {['MERN', 'Spring Boot', 'UI/UX', 'Java', 'Figma'].map((t) => (
                  <span key={t} className={styles.badgePill}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className={styles.scroll}>
        <div className={styles.scrollLine} />
      </div>

    </section>
  )
}
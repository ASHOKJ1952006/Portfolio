import { certifications } from '../data/portfolioData'
import styles from './Certifications.module.css'

export default function Certifications() {
  return (
    <section id="certifications" className={styles.certifications}>
      <div className="container">
        <p className="s-label sr">07 · Certifications</p>
        <h2 className="s-title sr">Professional <span>Credentials</span></h2>

        <div className={styles.grid}>
          {certifications.map((cert, i) => (
            <div
              key={cert.name}
              className={`${styles.card} sr ${i > 0 ? 'd' + i : ''}`}
              data-cursor
            >
              <div className={styles.iconWrap}>
                <span className={styles.icon}>{cert.icon}</span>
              </div>
              <div className={styles.info}>
                <div className={styles.name}>{cert.name}</div>
                <div className={styles.org}>{cert.org}</div>
                <div className={styles.date}>{cert.date}</div>
              </div>
              {/* Decorative corner */}
              <div className={styles.corner} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

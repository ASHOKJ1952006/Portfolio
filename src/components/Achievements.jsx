import { achievements } from '../data/portfolioData'
import styles from './Achievements.module.css'

const badgeClass = { g: styles.gold, s: styles.silver, b: styles.blue }

export default function Achievements() {
  return (
    <section id="achievements" className={styles.achievements}>
      <div className="container">
        <p className="s-label sr">06 · Achievements</p>
        <h2 className="s-title sr">Hackathons & <span>Awards</span></h2>

        <div className={styles.grid}>
          {achievements.map((ach, i) => (
            <div
              key={i}
              className={`${styles.card} sr ${i % 3 > 0 ? 'd' + (i % 3) : ''}`}
              data-cursor
            >
              <div className={`${styles.place} ${ach.badge === 'g' ? styles.placegold : ''}`}>
                {ach.place}
              </div>
              <span className={`${styles.badge} ${badgeClass[ach.badge]}`}>
                {ach.badgeText}
              </span>
              <div className={styles.event}>{ach.event}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

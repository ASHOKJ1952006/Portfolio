import { education } from '../data/portfolioData'
import styles from './Education.module.css'

export default function Education() {
  return (
    <section id="education" className={styles.education}>
      <div className="container">
        <p className="s-label sr">05 · Education</p>
        <h2 className="s-title sr">Academic <span>Path</span></h2>

        <div className={styles.grid}>
          {education.map((edu, i) => (
            <div
              key={edu.school}
              className={`${styles.card} sr ${i > 0 ? 'd' + i : ''}`}
              data-cursor
            >
              <div className={styles.icon}>{edu.icon}</div>
              <div className={styles.degree}>{edu.degree}</div>
              <div className={styles.school}>{edu.school}</div>
              <div className={styles.detail}>{edu.detail}</div>
              <div className={styles.grade}>{edu.grade}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

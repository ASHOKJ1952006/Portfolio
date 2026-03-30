import { experience } from '../data/portfolioData'
import styles from './Experience.module.css'

export default function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <p className="s-label sr">03 · Experience</p>
        <h2 className="s-title sr">Work <span>Journey</span></h2>

        <div className={styles.timeline}>
          {experience.map((exp, i) => (
            <div
              key={exp.company}
              className={`${styles.item} sr ${i > 0 ? 'd' + i : ''}`}
            >
              <div className={styles.dot} />
              <div className={styles.year}>{exp.period}</div>
              <div className={styles.company}>{exp.company}</div>
              <div className={styles.role}>{exp.role}</div>
              <ul className={styles.points}>
                {exp.points.map((pt, j) => (
                  <li key={j}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

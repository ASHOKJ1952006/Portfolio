import { skills } from '../data/portfolioData'
import styles from './Skills.module.css'

function MarqueeRow({ items, reverse = false }) {
  // Duplicate for seamless loop
  const doubled = [...items, ...items]
  return (
    <div className={styles.rowWrap}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ''}`}>
        {doubled.map((s, i) => (
          <span
            key={i}
            className={`${styles.pill} ${s.hot ? styles.hot : ''}`}
            data-cursor
          >
            {s.name}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <p className="s-label sr">02 · Skills</p>
        <h2 className="s-title sr">Technical <span>Arsenal</span></h2>
      </div>

      <div className={`${styles.marqueeWrap} sr`}>
        <MarqueeRow items={skills.row1} />
        <MarqueeRow items={skills.row2} reverse />
      </div>
    </section>
  )
}

import { skills } from '../data/portfolioData'
import styles from './Skills.module.css'

function MarqueeRow({ items, reverse = false }) {
  // Triple-duplicate so there's never a visible gap at any screen width
  const tripled = [...items, ...items, ...items]
  return (
    <div className={styles.rowWrap}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ''}`}>
        {tripled.map((s, i) => (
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

// Skill category summary shown below the marquee
const categories = [
  { num: '12+', label: 'Technologies' },
  { num: '4+',  label: 'Frameworks'   },
  { num: '2',  label: 'Databases'    },
  { num: '3+',  label: 'Design Tools' },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <p className="s-label sr">02 · Skills</p>
        <h2 className="s-title sr">Technical <span>Arsenal</span></h2>
      </div>

      {/* Frosted backdrop wraps both marquee rows */}
      <div className={`${styles.marqueeBackdrop} sr`}>
        <MarqueeRow items={skills.row1} />
        <MarqueeRow items={skills.row2} reverse />
      </div>

      {/* Category counters */}
      <div className="container">
        <div className={`${styles.countRow} sr d2`}>
          {categories.map((c) => (
            <div key={c.label} className={styles.countItem}>
              <span className={styles.countNum}>{c.num}</span>
              <span className={styles.countLbl}>{c.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
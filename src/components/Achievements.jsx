import { achievements } from '../data/portfolioData'
import styles from './Achievements.module.css'

// Map badge type → visual config
const config = {
  g: {
    cardClass:  styles.cardGold,
    rankClass:  styles.rankGold,
    trophy:     '🏆',
    yearPrefix: '',
  },
  s: {
    cardClass:  styles.cardSilver,
    rankClass:  styles.rankSilver,
    trophy:     '🥈',
    yearPrefix: '',
  },
  b: {
    cardClass:  styles.cardBlue,
    rankClass:  styles.rankBlue,
    trophy:     '🎖️',
    yearPrefix: '',
  },
}

// Extract year hint from event string
function extractYear(event) {
  const m = event.match(/\d{2}$/)
  return m ? '20' + m[0] : ''
}

function AchievementCard({ ach, index, large = false }) {
  const cfg = config[ach.badge]
  const year = extractYear(ach.event)

  return (
    <div
      className={`${styles.card} ${cfg.cardClass} sr ${index > 0 ? 'd' + Math.min(index, 4) : ''}`}
      data-cursor
    >
      {/* Decorative rank ghost text */}
      <div className={styles.rankBg}>{ach.place}</div>

      {/* Bottom accent line */}
      <div className={styles.accentLine} />

      {/* Content */}
      <div className={styles.inner}>
        {/* Top row: trophy + rank pill */}
        <div className={styles.iconRow}>
          <span className={styles.trophy}>{cfg.trophy}</span>
          <span className={`${styles.rankPill} ${cfg.rankClass}`}>
            {ach.badgeText}
          </span>
        </div>

        {/* Event name */}
        <div className={styles.event}>{ach.event}</div>

        {/* Year */}
        {year && <div className={styles.year}>· {year}</div>}
      </div>
    </div>
  )
}

// Summary counts
const summary = [
  { num: '2×', label: '1st Place Wins'  },
  { num: '2×', label: '2nd Place Wins'  },
  { num: '1',  label: 'SIH Pre-Finalist'},
  { num: '6',  label: 'Total Awards'    },
]

export default function Achievements() {
  // Split: gold cards go featured (top), rest go to bottom row
  const goldCards  = achievements.filter(a => a.badge === 'g')
  const otherCards = achievements.filter(a => a.badge !== 'g')

  return (
    <section id="achievements" className={styles.achievements}>
      <div className="container">

        <p className="s-label sr">06 · Achievements</p>
        <h2 className="s-title sr">Hackathons &amp; <span>Awards</span></h2>

        {/* ── Featured: 2 gold wins — large cards ── */}
        <div className={`${styles.featured} sr`}>
          {goldCards.map((ach, i) => (
            <AchievementCard key={i} ach={ach} index={i} large />
          ))}
        </div>

        {/* ── Rest: silver + blue — smaller cards ── */}
        <div className={styles.rest}>
          {otherCards.map((ach, i) => (
            <AchievementCard key={i} ach={ach} index={i + goldCards.length} />
          ))}
        </div>

        {/* ── Summary bar ── */}
        <div className={`${styles.summary} sr d3`}>
          {summary.map((s) => (
            <div key={s.label} className={styles.sumItem}>
              <span className={styles.sumNum}>{s.num}</span>
              <span className={styles.sumLbl}>{s.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
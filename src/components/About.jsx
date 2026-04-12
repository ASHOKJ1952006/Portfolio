import { personal } from '../data/portfolioData'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">

        <p className="s-label sr">01 · About Me</p>
        <h2 className="s-title sr">
          Who Is <span>Ashok?</span>
        </h2>

        <div className={styles.grid}>

          {/* ══ LEFT — Photo ══ */}
          <div className={`${styles.photoWrap} sr`}>
            <div className={styles.frame}>
              {personal.photo ? (
                <img src={personal.photo} alt="Ashok J" className={styles.photo} />
              ) : (
                <div className={styles.placeholder}>
                  <div className={styles.initials}>AJ</div>
                  <div className={styles.hint}>
                    Add your photo to src/assets/ and update portfolioData.js
                  </div>
                </div>
              )}
              <div className={styles.overlay} />
            </div>

            {/* Ambient orb */}
            <div className={styles.orb} />

            {/* CGPA floating card */}
            <div className={styles.card}>
              <div className={styles.cardVal}>{personal.cgpa}</div>
              <div className={styles.cardLbl}>CGPA · KEC Erode</div>
            </div>
          </div>

          {/* ══ RIGHT — Text ══ */}
          <div className={`${styles.right} sr d2`}>

            {/* Bio */}
            {personal.bio.map((p, i) => (
              <p key={i} className={styles.para}>{p}</p>
            ))}

            <div className={styles.divider} />

            {/* Languages */}
            <p className={styles.subLabel}>Languages</p>
            <div className={styles.langs}>
              {personal.languages.map((l) => (
                <span key={l.lang} className={styles.lang}>
                  {l.lang}
                  <span style={{ opacity: 0.4, margin: '0 6px' }}>·</span>
                  {l.level}
                </span>
              ))}
            </div>

            {/* Interests */}
            <p className={styles.subLabel}>Interests & Skills</p>
            <div className={styles.tags}>
              {[
                'Web Dev', 'UI/UX', 'MERN Stack', 'Spring Boot',
                'Problem Solving', 'Design Thinking', 'Team Work',
              ].map((t) => (
                <span key={t} className={styles.tag} data-cursor>{t}</span>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
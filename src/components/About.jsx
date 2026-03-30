import { personal } from '../data/portfolioData'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <p className="s-label sr">01 · About Me</p>
        <h2 className="s-title sr">Who Is <span>Ashok?</span></h2>

        <div className={styles.grid}>
          {/* Photo */}
          <div className={`${styles.photoWrap} sr`}>
            <div className={styles.frame}>
              {personal.photo ? (
                <img src={personal.photo} alt="Ashok J" className={styles.photo} />
              ) : (
                <div className={styles.placeholder}>
                  <div className={styles.initials}>AJ</div>
                  <div className={styles.hint}>[ Add your photo to src/assets/ and update portfolioData.js ]</div>
                </div>
              )}
              <div className={styles.overlay} />
            </div>
            <div className={styles.orb} />
            <div className={styles.card}>
              <div className={styles.cardVal}>{personal.cgpa}</div>
              <div className={styles.cardLbl}>CGPA · KEC Erode</div>
            </div>
          </div>

          {/* Text */}
          <div className={`${styles.right} sr d2`}>
            {personal.bio.map((p, i) => (
              <p key={i} className={styles.para}>{p}</p>
            ))}

            {/* Language pills */}
            <div className={styles.langs}>
              {personal.languages.map((l) => (
                <span key={l.lang} className={styles.lang}>
                  {l.lang} — {l.level}
                </span>
              ))}
            </div>

            {/* Interest tags */}
            <div className={styles.tags}>
              {['Web Dev', 'UI/UX', 'MERN Stack', 'Spring Boot', 'Problem Solving', 'Design Thinking', 'Team Work'].map((t) => (
                <span key={t} className={styles.tag} data-cursor>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

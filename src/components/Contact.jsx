import { personal } from '../data/portfolioData'
import styles from './Contact.module.css'

const links = [
  { href: `mailto:${personal.email}`, label: personal.email,   icon: '✉' },
  { href: `tel:${personal.phone}`,    label: personal.phone,   icon: '✆' },
  { href: personal.github,            label: 'GitHub',          icon: '⌥', external: true },
  { href: personal.linkedin,          label: 'LinkedIn',        icon: 'in', external: true },
  { href: personal.portfolio,         label: 'Portfolio',       icon: '⊹', external: true },
]

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      {/* Radial glow */}
      <div className={styles.orb} />

      <div className="container">
        <div className={styles.inner}>
          <p className="s-label sr" style={{ justifyContent: 'center' }}>
            08 · Contact
          </p>

          <h2 className={`${styles.heading} sr`}>
            Let's Build
            <span className={styles.outline}>Together</span>
          </h2>

          <p className={`${styles.sub} sr d1`}>
            Open to full-time opportunities, freelance projects, and exciting
            collaborations. Based in Tamil Nadu — available worldwide.
          </p>

          <div className={`${styles.links} sr d2`}>
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={styles.link}
                target={l.external ? '_blank' : undefined}
                rel={l.external ? 'noreferrer' : undefined}
                data-cursor
              >
                <span className={styles.linkIcon}>{l.icon}</span>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerInner}>
            <span className={styles.ft}>
              Ashok J · <span className={styles.highlight}>2025</span> · Kongu Engineering College
            </span>
            <span className={styles.ft}>
              Built with <span className={styles.highlight}>React + Vite + Three.js</span>
            </span>
          </div>
        </div>
      </footer>
    </section>
  )
}

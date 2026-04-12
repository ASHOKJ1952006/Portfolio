import { useEffect, useState } from 'react'
import { personal } from '../data/portfolioData'
import styles from './Navbar.module.css'
import circle from '../assets/coat.png'
const links = [
  { href: '#about',          label: 'About'    },
  { href: '#skills',         label: 'Skills'   },
  { href: '#experience',     label: 'Work'     },
  { href: '#projects',       label: 'Projects' },
  { href: '#achievements',   label: 'Awards'   },
  { href: '#certifications', label: 'Certs'    },
  { href: '#contact',        label: 'Contact'  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="/" className={styles.logo}>
        <img src={circle} alt="logo" className={styles.logoImg} />
        <span>{personal.initials}</span>
      </a>

      <ul className={styles.menu}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className={styles.link}>{l.label}</a>
          </li>
        ))}
      </ul>

      {/* <a href={`mailto:${personal.email}`} className={styles.hire}>
        Hire Me
      </a> */}
    </nav>
  )
}

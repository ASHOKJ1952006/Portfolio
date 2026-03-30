import { projects } from '../data/portfolioData'
import styles from './Projects.module.css'

function ProjectTile({ project, delay }) {
  return (
    <div
      className={`${styles.tile} sr ${delay ? 'd' + delay : ''}`}
      style={{ '--proj-bg': project.gradient }}
      data-cursor
    >
      <div className={styles.bg} />
      <div className={styles.num}>{project.number}</div>

      <div className={styles.content}>
        <div className={styles.techRow}>
          {project.tech.map((t) => (
            <span key={t} className={styles.tech}>{t}</span>
          ))}
        </div>

        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.period}>{project.period}</p>
        <p className={styles.desc}>{project.desc}</p>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className={styles.link}
          >
            View Repository ↗
          </a>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <p className="s-label sr">04 · Projects</p>
        <h2 className="s-title sr">Featured <span>Builds</span></h2>
      </div>

      <div className={styles.grid}>
        {projects.map((p, i) => (
          <ProjectTile key={p.number} project={p} delay={i > 0 ? i : 0} />
        ))}
      </div>
    </section>
  )
}

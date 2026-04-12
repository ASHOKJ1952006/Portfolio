import Cursor          from './components/Cursor'
import ThreeBackground from './components/ThreeBackground'
import Navbar          from './components/Navbar'
import Hero            from './components/Hero'
import About           from './components/About'
import Skills          from './components/Skills'
import Experience      from './components/Experience'
import Projects        from './components/Projects'
import Education       from './components/Education'
import Achievements    from './components/Achievements'
import Certifications  from './components/Certifications'
import Contact         from './components/Contact'
import useScrollReveal from './hooks/useScrollReveal'

export default function App() {
  // Activate scroll-triggered reveal animations
  useScrollReveal()

  return (
    <>
      {/* Custom cursor */}
      <Cursor />

      {/* Three.js animated background — fixed, behind everything */}
      <ThreeBackground />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
    </>
  )
}

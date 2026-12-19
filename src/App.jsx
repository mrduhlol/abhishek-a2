import { useForestAudio } from './useForestAudio.js'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import { useRef, useState } from 'react'
import { PROJECTS } from './data/projects.js'

const email = 'abhishek.a2534@gmail.com'
const base = import.meta.env.BASE_URL

function Project({ project }) {
  const dialog = useRef(null)
  const [slide, setSlide] = useState(0)
  const shots = project.screenshots
  return (
    <>
      <button onClick={() => dialog.current.showModal()}>{project.name}</button>
      <dialog ref={dialog} aria-label={project.name} onClose={() => setSlide(0)}>
        <button className="close" aria-label="Close" onClick={() => dialog.current.close()}>×</button>
        <div className="details">
          <div>
            <small>{project.category}</small>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <a href={project.github}>View on GitHub ↗</a>
          </div>
          <figure>
            <img loading="lazy" src={base + shots[slide]} alt={project.name + ' screenshot ' + (slide + 1)} />
            {shots.length > 1 && <button onClick={() => setSlide((slide + 1) % shots.length)}>
              Next image · {slide + 1}/{shots.length} →
            </button>}
          </figure>
        </div>
      </dialog>
    </>
  )
}

export default function App() {
  const { enabled, toggle } = useForestAudio()
  const [copy, setCopy] = useState('Copy email')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopy('Copied ✓')
      setTimeout(() => setCopy('Copy email'), 2200)
    } catch {
      setCopy(email)
    }
  }

  return (
    <main>
      <header>
        <div>
          <span lang="kn">ನಮಸ್ಕಾರ</span>
          <h1>Abhishek <em>A.</em></h1>
          <small>Software developer</small>
          <button className="sound" aria-pressed={enabled} aria-label="Forest sound" onClick={toggle}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d={enabled ? "M2 8v4 M6 5v10 M10 2v16 M14 6v8 M18 8v4" : "M2 9v2 M6 8v4 M10 9v2 M14 8v4 M18 9v2"} />
              </svg>
              Sound {enabled ? "on" : "off"}
            </button>
        </div>
        <section>
          <h2>Socials</h2>
          <a href="https://github.com/mrduhlol">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/duhlol">LinkedIn ↗</a>
        </section>
        <section>
          <h2>Projects</h2>
          {PROJECTS.map(project => <Project key={project.id} project={project} />)}
        </section>
        <section>
          <h2>Contact</h2>
          <a href={'mailto:' + email}>Email me ↗</a>
          <button aria-live="polite" onClick={copyEmail}>{copy}</button>
        </section>
      </header>
      <div className="mural" tabIndex={0} role="region" aria-label="Karnataka panorama">
        <img src={base + 'karnataka.webp'} width="1774" height="887"
          alt="Hampi stone chariot and a Mysuru Dasara elephant flank a sunset river dotted with coracles." />
      </div>
    </main>
  )
}

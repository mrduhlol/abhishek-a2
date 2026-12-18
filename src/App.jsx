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
  const [art, setArt] = useState(false)
  const [copy, setCopy] = useState('Copy email')
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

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
    <main className={paused ? 'paused' : ''}>
      <img className="print" src={base + 'tide.png'} alt="A red sail beneath a curling indigo wave" />
      <div className="flock" aria-hidden="true">
        {[0, 1, 2, 3, 4].map(i => <i key={i} />)}
      </div>
      <header hidden={art}>
        <div>
          <h1>Abhishek A<span>.</span></h1>
          <small>Software developer</small>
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
      <footer>
        <button onClick={() => setArt(!art)}>{art ? 'Show portfolio' : 'View art'}</button>
        <button onClick={() => setPaused(!paused)}>{paused ? 'Play motion' : 'Pause motion'}</button>
        <a download href={base + 'tide.png'}>Save print ↓</a>
      </footer>
    </main>
  )
}

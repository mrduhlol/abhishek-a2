import { useEffect, useState } from 'react'
import { PROJECTS } from './data/projects.js'

const CONTACT = {
  email: 'abhishek.a2534@gmail.com',
  github: 'https://github.com/mrduhlol',
  linkedin: 'https://www.linkedin.com/in/duhlol',
}

const PROJECT_MEDIA = {
  orbit: {
    icon: 'win98-project-icons/orbit.png',
    preview: null,
    category: 'Linux / Desktop',
    featured: true,
    accentGlow: '#6395b8',
  },
  voxlink: {
    icon: 'expedition/logos/voxlink.png',
    preview: null,
    category: 'Android + Linux',
    featured: true,
    accentGlow: '#6db56e',
  },
  'black-jack': {
    icon: 'expedition/logos/black-jack.svg',
    preview: 'win98-projects/black-jack.png',
    category: 'Multiplayer Web',
    featured: true,
    accentGlow: '#e06b4f',
  },
  inkora: {
    icon: 'expedition/logos/inkora.svg',
    preview: null,
    category: 'Android App',
    featured: true,
    accentGlow: '#d99152',
  },
  'github-widgets': {
    icon: 'expedition/logos/github-widgets.svg',
    preview: 'win98-projects/github-widgets.webp',
    category: 'Android Widget',
    featured: false,
    accentGlow: '#82c459',
  },
  docutype: {
    icon: 'expedition/logos/docutype.svg',
    preview: 'win98-projects/docutype.png',
    category: 'Browser Extension',
    featured: false,
    accentGlow: '#4eb3bf',
  },
  stikr: {
    icon: 'expedition/logos/stikr.png',
    preview: 'win98-projects/stikr.webp',
    category: 'Android / ML Kit',
    featured: false,
    accentGlow: '#b18cd9',
  },
}

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'android', label: 'Android' },
  { id: 'desktop', label: 'Desktop & Linux' },
  { id: 'web', label: 'Web' },
]

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true
  const tech = project.tech.join(' ').toLowerCase()
  if (filterId === 'android') return tech.includes('kotlin') || tech.includes('android')
  if (filterId === 'desktop') return tech.includes('gtk') || tech.includes('rust') || tech.includes('tauri')
  if (filterId === 'web') {
    return tech.includes('javascript') || tech.includes('typescript') || tech.includes('web')
  }
  return true
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [copied, setCopied] = useState(false)

  const baseUrl = import.meta.env.BASE_URL
  const visibleProjects = PROJECTS.filter((p) => matchesFilter(p, activeFilter))

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${CONTACT.email}`
    }
  }

  return (
    <div className="shell">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />

      <header className="topbar">
        <div className="container topbar-inner">
          <a className="brand" href="#top">
            <span className="brand-dot" aria-hidden="true" />
            Abhishek A.
          </a>
          <nav className="nav" aria-label="Primary">
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
            <a className="nav-cta" href={CONTACT.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-badge">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Open-source builder · Android, Linux &amp; Web</span>
          </div>

          <h1 className="hero-title">
            Software built to feel <span className="hero-accent">sharp, local &amp; fast.</span>
          </h1>

          <p className="hero-sub">
            I’m Abhishek A. — I build native Android apps, Linux desktop utilities, browser
            extensions, and real-time web tools. Here are my major repositories.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore {PROJECTS.length} Projects ↓
            </a>
            <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
              {copied ? 'Email Copied ✓' : CONTACT.email}
            </button>
            <a className="btn btn-ghost" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </section>

        <section id="projects" className="projects-section container" aria-labelledby="projects-title">
          <div className="section-header">
            <div>
              <p className="section-kicker">Selected Repositories</p>
              <h2 id="projects-title" className="section-title">
                Major Projects
              </h2>
            </div>

            <div className="filter-group" role="group" aria-label="Filter projects">
              {FILTERS.map((filter) => {
                const count = PROJECTS.filter((p) => matchesFilter(p, filter.id)).length
                const isActive = activeFilter === filter.id
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className={isActive ? 'filter-pill is-active' : 'filter-pill'}
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    <span>{filter.label}</span>
                    <span className="filter-count">{count}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="bento-grid">
            {visibleProjects.map((project, idx) => {
              const media = PROJECT_MEDIA[project.id] || {}
              const isWide = activeFilter === 'all' && (idx === 0 || idx === 3 || idx === 6)
              return (
                <article
                  key={project.id}
                  className={isWide ? 'project-card is-wide' : 'project-card'}
                  style={{ '--card-accent': media.accentGlow || project.accent }}
                >
                  <div className="card-glow" aria-hidden="true" />

                  <div className="card-top">
                    <div className="card-identity">
                      {media.icon && (
                        <div className="card-icon">
                          <img src={`${baseUrl}${media.icon}`} alt="" width="28" height="28" />
                        </div>
                      )}
                      <div>
                        <span className="card-category">{media.category || 'Project'}</span>
                        <h3 className="card-title">{project.name}</h3>
                      </div>
                    </div>

                    <a
                      className="card-ext"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.name} on GitHub`}
                    >
                      GitHub ↗
                    </a>
                  </div>

                  {media.preview && (
                    <button
                      type="button"
                      className="card-preview-btn"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.name} details`}
                    >
                      <img
                        src={`${baseUrl}${media.preview}`}
                        alt={`${project.name} preview`}
                        loading="lazy"
                      />
                    </button>
                  )}

                  <p className="card-tagline">{project.tagline}</p>
                  <p className="card-desc">{project.description}</p>

                  <div className="card-footer">
                    <ul className="tech-pills" aria-label="Tech stack">
                      {project.tech.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      className="card-inspect"
                      onClick={() => setSelectedProject(project)}
                    >
                      Details →
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <footer id="contact" className="contact-section container" aria-labelledby="contact-title">
        <div className="contact-box">
          <div className="contact-copy">
            <p className="section-kicker">Contact</p>
            <h2 id="contact-title" className="contact-title">
              Let’s build something.
            </h2>
            <p className="contact-sub">
              Reach out for collaborations, engineering roles, or questions about any repository.
            </p>
          </div>

          <div className="contact-links">
            <button type="button" className="contact-card" onClick={handleCopyEmail}>
              <span className="contact-label">Email {copied ? '· Copied!' : '· Click to copy'}</span>
              <span className="contact-value">{CONTACT.email}</span>
            </button>

            <a className="contact-card" href={CONTACT.github} target="_blank" rel="noreferrer">
              <span className="contact-label">GitHub</span>
              <span className="contact-value">github.com/mrduhlol ↗</span>
            </a>

            <a className="contact-card" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">linkedin.com/in/duhlol ↗</span>
            </a>
          </div>
        </div>

        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Abhishek A.</span>
          <span>Built with React &amp; Vite</span>
        </div>
      </footer>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-panel"
            style={{
              '--card-accent':
                (PROJECT_MEDIA[selectedProject.id] &&
                  PROJECT_MEDIA[selectedProject.id].accentGlow) ||
                selectedProject.accent,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div className="card-identity">
                {PROJECT_MEDIA[selectedProject.id]?.icon && (
                  <div className="card-icon">
                    <img
                      src={`${baseUrl}${PROJECT_MEDIA[selectedProject.id].icon}`}
                      alt=""
                      width="32"
                      height="32"
                    />
                  </div>
                )}
                <div>
                  <span className="card-category">
                    {PROJECT_MEDIA[selectedProject.id]?.category || 'Project'}
                  </span>
                  <h3 id="modal-title" className="modal-title">
                    {selectedProject.name}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close details"
              >
                ✕
              </button>
            </div>

            {PROJECT_MEDIA[selectedProject.id]?.preview && (
              <div className="modal-preview">
                <img
                  src={`${baseUrl}${PROJECT_MEDIA[selectedProject.id].preview}`}
                  alt={`${selectedProject.name} screenshot`}
                />
              </div>
            )}

            <p className="modal-tagline">{selectedProject.tagline}</p>
            <p className="modal-desc">{selectedProject.description}</p>

            <ul className="tech-pills" aria-label="Tech stack">
              {selectedProject.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <div className="modal-actions">
              <a
                className="btn btn-primary"
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
              >
                View Repository on GitHub ↗
              </a>
              {selectedProject.live && (
                <a
                  className="btn btn-secondary"
                  href={selectedProject.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Live ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

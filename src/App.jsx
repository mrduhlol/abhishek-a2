import { useState } from 'react'
import { PROJECTS } from './data/projects.js'

const CONTACT = {
  email: 'abhishek.a2534@gmail.com',
  github: 'https://github.com/mrduhlol',
  linkedin: 'https://www.linkedin.com/in/duhlol',
}

export default function App() {
  const [activeId, setActiveId] = useState(PROJECTS[0].id)
  const [screenIndex, setScreenIndex] = useState(0)
  const [copied, setCopied] = useState(false)

  const baseUrl = import.meta.env.BASE_URL
  const activeProject = PROJECTS.find((p) => p.id === activeId) || PROJECTS[0]
  const screenshots = activeProject.screenshots || []
  const currentScreenshot = screenshots[screenIndex] || screenshots[0]

  function selectProject(id) {
    if (id !== activeId) {
      setActiveId(id)
      setScreenIndex(0)
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${CONTACT.email}`
    }
  }

  return (
    <div className="frame">
      <header className="topbar">
        <div className="topbar-cell topbar-brand">
          <span className="status-sq" aria-hidden="true" />
          <span>ABHISHEK A. // DEV</span>
        </div>
        <div className="topbar-cell topbar-meta">
          <span>INDEX: 0{PROJECTS.length} REPOS</span>
        </div>
        <nav className="topbar-cell topbar-nav" aria-label="Primary">
          <a href="#work">WORK</a>
          <a href="#contact">CONTACT</a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer">
            GH ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="masthead" aria-labelledby="masthead-title">
          <div className="masthead-top">
            <p className="mono-label">INDEPENDENT SOFTWARE DEVELOPER — ANDROID &amp; WEB</p>
            <h1 id="masthead-title" className="masthead-title">
              ABHISHEK A.
            </h1>
          </div>

          <div className="masthead-bar">
            <div className="masthead-statement">
              LOCAL-FIRST ANDROID APPS, BROWSER EXTENSIONS &amp; UTILITY SOFTWARE.
            </div>
            <div className="masthead-actions">
              <button type="button" className="brutal-btn brutal-btn-accent" onClick={handleCopyEmail}>
                {copied ? 'COPIED TO CLIPBOARD ✓' : CONTACT.email}
              </button>
              <a className="brutal-btn" href={CONTACT.github} target="_blank" rel="noreferrer">
                GITHUB ↗
              </a>
              <a className="brutal-btn" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                LINKEDIN ↗
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="work-section" aria-labelledby="work-heading">
          <div className="work-bar">
            <h2 id="work-heading" className="work-heading">
              SELECTED REPOSITORIES [0{PROJECTS.length}]
            </h2>
          </div>

          <div className="work-split">
            <ol className="repo-list">
              {PROJECTS.map((project, idx) => {
                const isSelected = project.id === activeProject.id
                return (
                  <li
                    key={project.id}
                    className={isSelected ? 'repo-row is-selected' : 'repo-row'}
                    onMouseEnter={() => selectProject(project.id)}
                  >
                    <button
                      type="button"
                      className="repo-trigger"
                      aria-current={isSelected ? 'true' : undefined}
                      onClick={() => selectProject(project.id)}
                      onFocus={() => selectProject(project.id)}
                    >
                      <span className="repo-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="repo-id">
                        <img
                          className="repo-icon"
                          src={`${baseUrl}${project.icon}`}
                          alt=""
                          width="36"
                          height="36"
                        />
                        <span className="repo-name">{project.name}</span>
                      </span>
                      <span className="repo-cat">{project.category}</span>
                      <span className="repo-arrow" aria-hidden="true">
                        {isSelected ? '■' : '→'}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>

            <aside className="stage" aria-live="polite" aria-label="Selected project details">
              <div className="stage-head">
                <span className="mono-label">{activeProject.category}</span>
                {screenshots.length > 1 ? (
                  <div className="screen-switcher" role="group" aria-label="Switch screenshot">
                    {screenshots.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        className={i === screenIndex ? 'screen-tab is-active' : 'screen-tab'}
                        onClick={() => setScreenIndex(i)}
                      >
                        0{i + 1}
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className="mono-label">SCREEN // 01</span>
                )}
              </div>

              <div className="stage-visual">
                {currentScreenshot && (
                  <img
                    className="stage-screenshot"
                    src={`${baseUrl}${currentScreenshot}`}
                    alt={`${activeProject.name} screenshot`}
                  />
                )}
              </div>

              <div className="stage-body">
                <div className="stage-title-row">
                  <img
                    className="stage-app-icon"
                    src={`${baseUrl}${activeProject.icon}`}
                    alt=""
                    width="44"
                    height="44"
                  />
                  <div>
                    <h3 className="stage-title">{activeProject.name}</h3>
                    <p className="stage-tagline">{activeProject.tagline}</p>
                  </div>
                </div>

                <p className="stage-desc">{activeProject.description}</p>

                <ul className="stage-tech" aria-label="Technologies">
                  {activeProject.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>

              <div className="stage-actions">
                <a
                  className="stage-cta"
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  VIEW SOURCE ON GITHUB ↗
                </a>
                {activeProject.live && (
                  <a
                    className="stage-cta stage-cta-secondary"
                    href={activeProject.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    OPEN LIVE ↗
                  </a>
                )}
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="footer-banner">
          <span className="mono-label">DIRECT CONTACT</span>
          <h2 className="footer-title">GET IN TOUCH</h2>
        </div>

        <div className="footer-grid">
          <button type="button" className="footer-cell" onClick={handleCopyEmail}>
            <span className="mono-label">EMAIL // {copied ? 'COPIED ✓' : 'CLICK TO COPY'}</span>
            <span className="footer-link">{CONTACT.email}</span>
          </button>

          <a className="footer-cell" href={CONTACT.github} target="_blank" rel="noreferrer">
            <span className="mono-label">CODE // REPOSITORIES</span>
            <span className="footer-link">GITHUB.COM/MRDUHLOL ↗</span>
          </a>

          <a className="footer-cell" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
            <span className="mono-label">NETWORK // PROFILE</span>
            <span className="footer-link">LINKEDIN.COM/IN/DUHLOL ↗</span>
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ABHISHEK A.</span>
          <span>SWISS GRID // DARK</span>
        </div>
      </footer>
    </div>
  )
}

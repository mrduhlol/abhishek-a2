import { PROJECTS } from './data/projects.js'

export default function App() {
  return (
    <main>
      <img className="landscape" src={import.meta.env.BASE_URL + 'sunset.png'} alt="" />
      <h1>Abhishek A.</h1>
      <section>
        <h2>Socials</h2>
        <a href="https://github.com/mrduhlol">GitHub</a>
        <a href="https://www.linkedin.com/in/duhlol">LinkedIn</a>
      </section>
      <section>
        <h2>Projects</h2>
        {PROJECTS.map(({ id, name, github }) => (
          <a key={id} href={github}>{name}</a>
        ))}
      </section>
      <section>
        <h2>Contact me</h2>
        <a href="mailto:abhishek.a2534@gmail.com">Email me &#8599;</a>
      </section>
    </main>
  )
}

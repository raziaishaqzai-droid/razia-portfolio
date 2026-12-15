import Reveal from './Reveal'
import { skills } from '../data'
export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal><h2>Skills</h2></Reveal>
      <div className="skills-grid">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={i * 70} className="glass card">
            <h3>{g.title}</h3>
            <ul className="tags">{g.items.map(s => <li key={s}>{s}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

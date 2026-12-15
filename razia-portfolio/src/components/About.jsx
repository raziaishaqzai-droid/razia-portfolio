import Reveal from './Reveal'
import { languages, expertise } from '../data'
export default function About() {
  return (
    <section id="about" className="section">
      <div className="bento">
        <Reveal className="glass card">
          <h3 className="ph">About Me</h3>
          <p className="muted">I'm a Computer Science student in Kabul who builds websites and visual designs that are clear, responsive and easy to use. I write front-end code in HTML, CSS, JavaScript and React, build WordPress sites, and design in the Adobe suite.</p>
          <p className="muted">I'm studying for two Bachelor of Computer Science degrees, and I add practical skills through certifications in web design, graphic design and digital marketing. I'm looking for internships and junior roles where I can contribute to real products.</p>
          <div className="langs">
            {languages.map(l => <div key={l.name}><strong>{l.name}</strong><span>{l.level}</span></div>)}
          </div>
        </Reveal>
        <Reveal delay={100} className="glass card">
          <h3 className="ph">My Expertise</h3>
          {expertise.map(e => (
            <div key={e.name} className="bar"><span>{e.name}</span><div className="meter"><i style={{ width: `${e.pct}%` }} /></div><em>{e.pct}%</em></div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

import Reveal from './Reveal'
import { education, certifications, numbers } from '../data'
export default function Education() {
  return (
    <section id="education" className="section">
      <Reveal><h2>Education & certifications</h2></Reveal>
      <div className="edu-grid">
        <ol className="timeline">
          {education.map((e, i) => (
            <Reveal key={e.title + e.place} delay={i * 80}>
              <li className="glass card"><time>{e.date}</time><h3>{e.title}</h3><p>{e.place}</p></li>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120} className="glass card certs">
          <h3>Certifications</h3>
          <ul>{certifications.map(c => <li key={c.name}><span>{c.name}</span><b>{c.year}</b></li>)}</ul>
        </Reveal>
      </div>
      <Reveal className="glass card"><h3 className="ph">By The Numbers</h3><div className="numbers">{numbers.map(([n, l]) => <div key={l} className="glass tile"><b>{n}</b><span>{l}</span></div>)}</div></Reveal>
    </section>
  )
}

import Reveal from './Reveal'
import { process } from '../data'
export default function Process() {
  return (
    <section id="process" className="section">
      <Reveal className="glass card">
        <h3 className="ph">My Work Process</h3>
        <ol className="steps">
          {process.map((s, i) => (
            <li key={s.t}><span className="node">{s.i}</span><b>0{i + 1}</b><h4>{s.t}</h4><p>{s.d}</p></li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}

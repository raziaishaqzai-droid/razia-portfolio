import { useState } from 'react'
import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import { projects } from '../data'
const filters = [['all', 'All'], ['dev', 'Web Design & Web'], ['design', 'Design']]
export default function Projects() {
  const [f, setF] = useState('all')
  const list = projects.filter(p => f === 'all' || p.type === f)
  return (
    <section id="projects" className="section">
      <Reveal><h2>Projects</h2></Reveal>
      <div className="filters" role="tablist">
        {filters.map(([k, l]) => <button key={k} role="tab" aria-selected={f === k} className={f === k ? 'on' : ''} onClick={() => setF(k)}>{l}</button>)}
      </div>
      <div className="project-grid">
        {list.map((p, i) => <ProjectCard key={p.title} p={p} n={i} />)}
      </div>
    </section>
  )
}

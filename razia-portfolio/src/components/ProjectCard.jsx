const palettes = [['#2563EB', '#06B6D4'], ['#8B5CF6', '#2563EB'], ['#06B6D4', '#8B5CF6']]
function Art({ mark, n }) {
  const [a, b] = palettes[n % 3]
  return (
    <svg viewBox="0 0 400 220" className="art" role="img" aria-label={`${mark} project artwork`}>
      <defs><linearGradient id={`a${n}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width="400" height="220" fill={`url(#a${n})`} />
      <circle cx={80 + n * 30} cy="40" r="90" fill="#fff" opacity=".12" />
      <circle cx={340 - n * 20} cy="200" r="110" fill="#0B1120" opacity=".25" />
      <rect x="120" y="55" width="160" height="110" rx="16" fill="#0B1120" opacity=".35" />
      <rect x="136" y="72" width="60" height="6" rx="3" fill="#fff" opacity=".7" />
      <rect x="136" y="86" width="100" height="6" rx="3" fill="#fff" opacity=".4" />
      <text x="200" y="146" textAnchor="middle" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="34" fill="#fff">{mark}</text>
    </svg>
  )
}
export default function ProjectCard({ p, n }) {
  return (
    <article className="glass card project">
      <div className="thumb">{p.image ? <img src={p.image} alt={p.title} loading="lazy" /> : <Art mark={p.mark} n={n} />}</div>
      <div className="project-body">
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
        <ul className="tags small">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
        <div className="btns tight">
          {p.github && <a className="btn mini ghost" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
          {p.demo && <a className="btn mini primary" href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>}
          {p.behance && <a className="btn mini primary" href={p.behance} target="_blank" rel="noreferrer">Behance</a>}
        </div>
      </div>
    </article>
  )
}

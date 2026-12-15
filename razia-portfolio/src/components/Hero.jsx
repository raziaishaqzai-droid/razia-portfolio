import { contact } from '../data'
const chips = ['</>', 'Wp', 'Ps', 'Ai', 'Re']
const stats = [['2', 'Bachelor degrees'], ['8', 'Projects'], ['5', 'Certifications']]
const social = [['GH', 'GitHub'], ['in', 'LinkedIn'], ['Be', 'Behance'], ['@', 'Email']]
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <p className="badge"><i />Razia Ishaqzai · Kabul, Afghanistan</p>
        <h1>I build digital <span className="grad">experiences</span> that matter.</h1>
        <ul className="tags roles">
          {['Computer Science Student', 'Web Designer', 'WordPress Developer', 'Graphic Designer'].map(r => <li key={r}>{r}</li>)}
        </ul>
        <p className="lead">I am a Computer Science student with practical experience in Web Design, WordPress, Graphic Design, Front-End Development, and Digital Marketing. I enjoy creating responsive websites and user-friendly digital experiences while continuously improving my technical and creative skills.</p>
        <div className="btns">
          <a className="btn primary" href="#projects">View Projects</a>
          <a className="btn ghost" href="/Razia-Ishaqzai-CV.pdf" download>Download CV</a>
          <a className="btn ghost" href="#contact">Contact Me</a>
        </div>
        <div className="social">
          {social.map(([g, l]) => (
  <a key={l} className="sq" aria-label={l} href={contact.find(c => c.label === l).href} target="_blank" rel="noreferrer">{g}</a>
            ))}
        </div>
      </div>
      <div className="visual" aria-hidden="true">
        <div className="orbit">
          <div className="core glass"><span>RI</span></div>
          <svg viewBox="0 0 400 400" className="rings">
            <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2563EB" /><stop offset=".5" stopColor="#06B6D4" /><stop offset="1" stopColor="#8B5CF6" /></linearGradient></defs>
            <circle cx="200" cy="200" r="110" fill="none" stroke="url(#rg)" strokeWidth="1.5" strokeDasharray="4 8" />
            <circle cx="200" cy="200" r="165" fill="none" stroke="url(#rg)" strokeWidth="1" opacity=".6" />
            <circle cx="200" cy="200" r="195" fill="none" stroke="url(#rg)" strokeWidth="1" strokeDasharray="2 10" opacity=".4" />
          </svg>
          {chips.map((c, i) => (
            <div key={c} className="chip-wrap" style={{ '--i': i, '--n': chips.length }}><div className="chip glass">{c}</div></div>
          ))}
        </div>
        <div className="stats">
          {stats.map(([n, l]) => <div key={l} className="glass stat"><b>{n}</b><span>{l}</span></div>)}
        </div>
        <div className="glass codecard"><b>&lt;/&gt;</b><p>Clean Code<br />Responsive Design<br />Pixel Perfect</p></div>
      </div>
    </section>
  )
}

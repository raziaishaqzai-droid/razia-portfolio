import { useEffect, useState } from 'react'
import { nav } from '../data'
export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`nav ${solid ? 'solid' : ''}`}>
      <a href="#home" className="logo" aria-label="Home">Razia<span>.</span></a>
      <nav className={open ? 'links open' : 'links'}>
        {nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>{n}</a>)}
      </nav>
      <div className="nav-actions">
        <a className="btn mini ghost cv" href="/Razia-Ishaqzai-CV.pdf" download>Download CV</a>
        <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle light and dark mode">
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <button className="icon-btn menu" onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open}>{open ? '✕' : '☰'}</button>
      </div>
    </header>
  )
}

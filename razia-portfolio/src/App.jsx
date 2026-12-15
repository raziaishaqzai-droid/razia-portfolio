import { useEffect, useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Process from './components/Process'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

export default function App() {
  const [ready, setReady] = useState(false)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'dark' } catch { return 'dark' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])
  useEffect(() => { const t = setTimeout(() => setReady(true), 1700); return () => clearTimeout(t) }, [])
  return (
    <>
      <Loader hidden={ready} />
      <div className="bg-glow" aria-hidden="true" />
      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <Hero /><About /><Skills /><Projects /><Process /><Education /><Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

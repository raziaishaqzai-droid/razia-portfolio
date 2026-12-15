export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Razia Ishaqzai</p>
      <nav>{['Home', 'About', 'Projects', 'Contact'].map(n => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</nav>
    </footer>
  )
}

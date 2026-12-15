import { useState } from 'react'
import Reveal from './Reveal'
import { contact } from '../data'
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const send = e => {
    e.preventDefault()
    const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`
    window.location.href = `${contact[0].href}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
  }
  return (
    <section id="contact" className="section">
      <Reveal className="glass card contact">
        <div>
          <h3 className="ph">Let's Build Something Great</h3>
          <p className="muted">I'm open to internships, junior roles and freelance web and design projects. Send me a message and I'll reply as soon as I can.</p>
          <ul className="info">
            {contact.map(c => <li key={c.label}><span>{c.label}</span>{c.href ? <a href={c.href}>{c.value}</a> : <strong>{c.value}</strong>}</li>)}
          </ul>
        </div>
        <form onSubmit={send}>
          <div className="row">
            <input required placeholder="Your Name" value={f.name} onChange={set('name')} aria-label="Your name" />
            <input required type="email" placeholder="Your Email" value={f.email} onChange={set('email')} aria-label="Your email" />
          </div>
          <input required placeholder="Subject" value={f.subject} onChange={set('subject')} aria-label="Subject" />
          <textarea required rows="5" placeholder="Your Message" value={f.message} onChange={set('message')} aria-label="Your message" />
          <button className="btn primary" type="submit">Send Message</button>
        </form>
      </Reveal>
    </section>
  )
}

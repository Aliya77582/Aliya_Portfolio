import { useState } from 'react'
import { Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { profile } from '../data/portfolio.js'

const empty = { name: '', email: '', message: '' }
const short = (url) => url.replace(/^https?:\/\//, '')

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.message.trim()) {
      setStatus('Please enter your name and a message.')
      return
    }

    if (!profile.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus(`Your email app should open with the message ready. If it doesn't, write to ${profile.email}.`)
      return
    }

    setSending(true)
    setStatus('')
    try {
      const res = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setForm(empty)
      setStatus('Thank you! Your message has been sent.')
    } catch {
      setStatus(`Message not sent. Please email ${profile.email}.`)
    } finally {
      setSending(false)
    }
  }

  const details = [
    { Icon: Mail, label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
    { Icon: Github, label: 'GitHub', text: short(profile.github), href: profile.github },
    { Icon: Linkedin, label: 'LinkedIn', text: short(profile.linkedin), href: profile.linkedin },
    { Icon: MapPin, label: 'Location', text: profile.location },
  ]

  return (
    <Section id="contact" title="Get In" accent="Touch" subtitle="Have an internship, job or project in mind? Say hello.">
      <div className="contact-grid">
        <Reveal>
          <ul className="contact-list">
            {details.map(({ Icon, label, text, href }) => (
              <li key={label} className="card">
                <span className="icon-box">
                  <Icon size={20} />
                </span>
                <div>
                  <span className="meta">{label}</span>
                  {href ? (
                    <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
                      {text}
                    </a>
                  ) : (
                    <p>{text}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150}>
          <form className="card contact-form" onSubmit={submit}>
            <label>
              Name
              <input name="name" value={form.name} onChange={update} autoComplete="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={update} autoComplete="email" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" value={form.message} onChange={update} required />
            </label>
            <button type="submit" className="btn btn-primary" disabled={sending}>
              <Send size={18} /> {sending ? 'Sending…' : 'Send Message'}
            </button>
            <p className="form-status" role="status">{status}</p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

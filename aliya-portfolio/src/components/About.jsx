import { MapPin } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { about, profile } from '../data/portfolio.js'

export default function About() {
  return (
    <Section id="about" title="About" accent="Me">
      <div className="about-grid">
        <Reveal className="about-text">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p className="location">
            <MapPin size={18} /> {profile.location}
          </p>
          <ul className="tags">
            {about.softSkills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150}>
          <dl className="stats">
            {about.stats.map(({ value, label }) => (
              <div key={label} className="card stat">
                <dt>{label}</dt>
                <dd className="gradient-text">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}

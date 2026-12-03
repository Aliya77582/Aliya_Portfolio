import { GraduationCap } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { education } from '../data/portfolio.js'

export default function Education() {
  return (
    <Section id="education" title="My" accent="Education">
      <ol className="timeline">
        {education.map((item, i) => (
          <li key={item.degree}>
            <span className="timeline-icon">
              <GraduationCap size={20} />
            </span>
            <Reveal delay={i * 100}>
              <article className="card">
                <span className="meta">{item.year}</span>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
                <strong className="score">{item.score}</strong>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

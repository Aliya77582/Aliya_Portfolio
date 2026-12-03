import { BadgeCheck, ExternalLink } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { certifications } from '../data/portfolio.js'

export default function Certifications() {
  return (
    <Section id="certifications" title="My" accent="Certifications">
      <div className="grid-2">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 100}>
            <article className="card cert">
              <span className="icon-box">
                <BadgeCheck size={28} />
              </span>
              <div>
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
                <span className="meta">{cert.period}</span>
                {cert.link && (
                  <a className="link" href={cert.link} target="_blank" rel="noreferrer">
                    <ExternalLink size={16} /> Verify certificate
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

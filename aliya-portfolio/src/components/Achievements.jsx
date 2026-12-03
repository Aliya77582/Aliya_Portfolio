import { Trophy } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { achievements } from '../data/portfolio.js'

export default function Achievements() {
  return (
    <Section id="achievements" title="Academic" accent="Achievements">
      <div className="grid-3">
        {achievements.map((item, i) => (
          <Reveal key={item.title} delay={i * 100}>
            <article className="card achievement">
              <Trophy size={30} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

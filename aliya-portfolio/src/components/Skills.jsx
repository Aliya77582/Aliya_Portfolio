import { Atom, Boxes, Braces, Coffee, Database, FileCode2, GitBranch, Network, Palette, Server } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { skills } from '../data/portfolio.js'

const icons = {
  java: Coffee,
  oop: Boxes,
  dsa: Network,
  html: FileCode2,
  css: Palette,
  js: Braces,
  react: Atom,
  sql: Database,
  mysql: Server,
  git: GitBranch,
}

export default function Skills() {
  return (
    <Section id="skills" title="Technical" accent="Skills" subtitle="The tools and concepts I work with.">
      <div className="skills-grid">
        {skills.map(({ name, icon, detail }, i) => {
          const Icon = icons[icon] || Braces
          return (
            <Reveal key={name} delay={(i % 5) * 70}>
              <article className="card skill">
                <span className="icon-box">
                  <Icon size={26} />
                </span>
                <h3>{name}</h3>
                <p>{detail}</p>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

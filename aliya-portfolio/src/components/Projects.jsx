import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data/portfolio.js'

export default function Projects() {
  return (
    <Section id="projects" title="Featured" accent="Projects" subtitle="Things I have built while learning.">
      <div className="grid-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 100}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

import { ExternalLink, FolderGit2, Github } from 'lucide-react'

function ProjectLink({ href, label, missing, Icon }) {
  if (!href) {
    return (
      <span className="link disabled">
        <Icon size={17} /> {missing}
      </span>
    )
  }
  return (
    <a className="link" href={href} target="_blank" rel="noreferrer">
      <Icon size={17} /> {label}
    </a>
  )
}

export default function ProjectCard({ project }) {
  const { title, description, tech, github, demo, placeholder } = project
  return (
    <article className={`card project ${placeholder ? 'placeholder' : ''}`}>
      <span className="icon-box">
        <FolderGit2 size={26} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="tags">
        {tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="project-links">
        <ProjectLink href={github} label="GitHub" missing="Code coming soon" Icon={Github} />
        <ProjectLink href={demo} label="Live Demo" missing="Demo coming soon" Icon={ExternalLink} />
      </div>
    </article>
  )
}

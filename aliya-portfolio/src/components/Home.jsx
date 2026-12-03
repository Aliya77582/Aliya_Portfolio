import { CodeXml, Coffee, Database, Download, FolderGit2 } from 'lucide-react'
import useTypewriter from '../hooks/useTypewriter.js'
import SocialLinks from './SocialLinks.jsx'
import { asset, profile } from '../data/portfolio.js'

export default function Home() {
  const typed = useTypewriter(profile.roles)

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <span className="badge">
            <span className="dot" /> {profile.badge}
          </span>
          <h1>
            {profile.firstName}
            <br />
            <span className="gradient-text">{profile.lastName}</span>
          </h1>
          <p className="typed" aria-label={profile.roles[0]}>
            <span aria-hidden="true">{typed}</span>
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="hero-intro">{profile.intro}</p>
          <SocialLinks />
          <div className="actions">
            <a href="#projects" className="btn btn-primary">
              <FolderGit2 size={18} /> View Projects
            </a>
            <a href={asset(profile.resume)} className="btn btn-outline" download="Shaik-Aliya-Resume.pdf">
              <Download size={18} /> Download Resume
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-frame">
            {profile.photo ? (
              <img src={asset(profile.photo)} alt={profile.name} />
            ) : (
              <div className="monogram" role="img" aria-label="Profile photo placeholder">
                <span className="gradient-text">SA</span>
              </div>
            )}
          </div>
          <span className="chip chip-1"><Coffee size={20} /> Java</span>
          <span className="chip chip-2"><CodeXml size={20} /> React</span>
          <span className="chip chip-3"><Database size={20} /> SQL</span>
        </div>
      </div>
    </section>
  )
}

import Reveal from './Reveal.jsx'

export default function Section({ id, title, accent, subtitle, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <Reveal className="section-head">
          <h2>
            {title} <span className="gradient-text">{accent}</span>
          </h2>
          {subtitle && <p>{subtitle}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

import portfolio from '../../data/portfolio.json'
import { Placeholder, Reveal, SectionHeading } from '../ui'

export function Projects() {
  return (
    <section id="projects" className="section section-observed projects-section">
      <Reveal>
        <SectionHeading number="04" eyebrow="Ideas made visible" title="Projects" />
      </Reveal>

      <div className="project-list">
        {portfolio.projects.map((project, index) => (
          <article className="project-spread" key={project.title}>
            <Reveal className="project-visual">
              <Placeholder
                path={project.media[0]}
                className="project-image"
                index={`Project / 0${index + 1}`}
              />
            </Reveal>
            <Reveal className="project-copy" delay={0.1}>
              <div className="story-meta">
                <span>{project.period}</span>
                <span>{project.role}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="tool-list" aria-label="Tools">
                {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
              {project.link && (
                <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                  Visit project <span aria-hidden="true">↗</span>
                </a>
              )}
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  )
}

import portfolio from '../../data/portfolio.json'
import { Placeholder, Reveal, SectionHeading } from '../ui'

export function Honors() {
  return (
    <section id="honors" className="section section-observed honors-section">
      <Reveal>
        <SectionHeading number="07" eyebrow="A record of effort" title="Honors & Certificates" />
      </Reveal>

      <div className="honor-groups">
        {portfolio.honors.map((group, groupIndex) => (
          <article className="honor-group" key={group.title}>
            <Reveal className={`honor-gallery${group.title.startsWith('Academic') ? ' certificate-gallery' : ''}`}>
              {group.media.map((path, imageIndex) => (
                <Placeholder
                  key={`${path}-${imageIndex}`}
                  path={path}
                  index={`${groupIndex + 1}.${imageIndex + 1}`}
                />
              ))}
            </Reveal>
            <Reveal className="honor-copy" delay={0.1}>
              <p className="eyebrow">{group.date} · {group.grade}</p>
              <h3>{group.title}</h3>
              <ol>
                {group.awards.map((award) => <li key={award}>{award}</li>)}
              </ol>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  )
}

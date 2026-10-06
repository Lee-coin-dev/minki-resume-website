import portfolio from '../../data/portfolio.json'
import { Reveal, SectionHeading } from '../ui'

export function Volunteership() {
  return (
    <section id="volunteership" className="section section-observed volunteer-section">
      <Reveal>
        <SectionHeading number="05" eyebrow="Service in small gestures" title="Volunteership" />
      </Reveal>

      <div className="volunteer-list">
        {portfolio.sportsVolunteer.map((item, index) => (
          <Reveal className="volunteer-item" delay={index * 0.05} key={item.title}>
            <span className="volunteer-index">{String(index + 1).padStart(2, '0')}</span>
            <article>
              <h3>{item.title}</h3>
              <div className="volunteer-subhead">
                <span>{item.role}</span>
                <span>{item.org}</span>
                <span>{item.period}</span>
              </div>
              <p>{item.result}</p>
              {item.link && (
                <a className="text-link" href={item.link} target="_blank" rel="noreferrer">
                  {item.link.includes('youtube') ? 'Watch performance' : 'View record'}
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

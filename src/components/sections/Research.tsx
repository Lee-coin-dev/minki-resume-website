import portfolio from '../../data/portfolio.json'
import { Placeholder, Reveal, SectionHeading } from '../ui'

export function Research() {
  return (
    <section id="research" className="section section-observed research-section">
      <Reveal>
        <SectionHeading number="06" eyebrow="Questions, evidence, writing" title="Research & Publication" />
      </Reveal>

      <div className="research-grid">
        {portfolio.research.map((item) => {
          const cover = item.media[0]
          return (
            <Reveal className={`research-card${cover ? '' : ' no-cover'}`} key={item.title}>
              {cover && <Placeholder path={cover} className="research-cover" />}
              <div className="research-copy">
                <p className="eyebrow">{item.publication} · {item.period}</p>
                <h3>{item.title}</h3>
                <div className="research-detail">
                  <p>{item.abstract}</p>
                  <a className="text-link" href={item.link} target="_blank" rel="noreferrer">
                    Read source <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

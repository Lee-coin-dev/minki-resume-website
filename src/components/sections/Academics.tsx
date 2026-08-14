import portfolio from '../../data/portfolio.json'
import { Placeholder, Reveal, SectionHeading } from '../ui'

export function Academics() {
  return (
    <section id="academics" className="section section-observed academics-section">
      <Reveal>
        <SectionHeading number="02" eyebrow="A path of learning" title="Academics" />
      </Reveal>

      <div className="academic-list">
        {portfolio.academics.schools.map((school, index) => (
          <Reveal className="academic-row" delay={index * 0.08} key={school.name}>
            <Placeholder path={school.logo} className="school-logo" index={`0${index + 1}`} />
            <div className="academic-name">
              <p className="eyebrow">{school.grade}</p>
              <h3>{school.name}</h3>
            </div>
            <p className="academic-address">{school.address}</p>
            <p className="academic-period">{school.period}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

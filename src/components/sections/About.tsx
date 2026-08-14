import portfolio from '../../data/portfolio.json'
import { Placeholder, Reveal, SectionHeading } from '../ui'

export function About() {
  const { intro } = portfolio

  return (
    <section id="about" className="section section-observed about-section">
      <Reveal>
        <SectionHeading number="01" eyebrow="A portrait in words" title="About me" />
      </Reveal>

      <div className="about-grid">
        <Reveal className="about-copy">
          <span className="drop-cap" aria-hidden="true">H</span>
          <p>{intro.about}</p>
        </Reveal>

        <Reveal className="about-aside" delay={0.12}>
          <Placeholder path={intro.profileImage} className="profile-placeholder" />
          <address className="contact-card">
            <p className="eyebrow">Personal card</p>
            <dl>
              <div><dt>Name</dt><dd>{intro.contact.name}</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${intro.contact.email}`}>{intro.contact.email}</a></dd></div>
              <div><dt>Tel</dt><dd>{intro.contact.tel}</dd></div>
              <div><dt>Address</dt><dd>{intro.contact.address}</dd></div>
            </dl>
          </address>
        </Reveal>
      </div>
    </section>
  )
}

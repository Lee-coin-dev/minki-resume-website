import portfolio from '../../data/portfolio.json'
import { Reveal } from '../ui'

export function Contact() {
  const { contact } = portfolio.intro

  return (
    <footer id="contact" className="contact-section section-observed">
      <Reveal className="contact-topline">
        <span>Let’s keep in touch.</span>
        <span>Seoul, Republic of Korea</span>
      </Reveal>
      <Reveal>
        <p className="eyebrow">Contact / 08</p>
        <h2>Minki<br /><i>Suh</i></h2>
      </Reveal>
      <Reveal className="contact-links" delay={0.1}>
        <a href={`mailto:${contact.email}`}>{contact.email}<span>↗</span></a>
        <a href={`tel:${contact.tel.replace(/[^+\d]/g, '')}`}>{contact.tel}<span>↗</span></a>
        <p>{contact.address}</p>
      </Reveal>
      <p className="contact-credit">Portfolio prototype © 2026</p>
    </footer>
  )
}

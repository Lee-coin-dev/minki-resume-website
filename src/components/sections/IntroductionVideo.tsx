import portfolio from '../../data/portfolio.json'
import { Reveal } from '../ui'

export function IntroductionVideo() {
  return (
    <section className="video-section" aria-labelledby="video-title">
      <Reveal className="video-heading">
        <p className="eyebrow">Moving portrait / 01:00</p>
        <h2 id="video-title">Introduction<br />Video</h2>
      </Reveal>
      <Reveal className="video-frame" delay={0.1}>
        <iframe
          src={portfolio.intro.videoUrl}
          title="Minki Suh introduction video"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </Reveal>
    </section>
  )
}

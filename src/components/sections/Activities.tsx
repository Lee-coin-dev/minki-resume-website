import portfolio from '../../data/portfolio.json'
import { Placeholder, Reveal, SectionHeading } from '../ui'

export function Activities() {
  return (
    <section id="activities" className="section section-observed activities-section">
      <Reveal>
        <SectionHeading number="03" eyebrow="Practice becomes character" title="Activities" />
      </Reveal>

      <div className="activity-editorial">
        {portfolio.activities.map((activity, index) => {
          const hasMedia = activity.media.length > 0
          return (
            <Reveal
              className={`activity-story story-${(index % 4) + 1} ${hasMedia ? '' : 'text-only'}`}
              delay={(index % 3) * 0.06}
              key={activity.title}
            >
              {hasMedia && (
                <Placeholder
                  path={activity.media[0]}
                  className="activity-image"
                  index={String(index + 1).padStart(2, '0')}
                />
              )}
              <article className="activity-caption">
                <div className="story-meta">
                  <span>{activity.org}</span>
                  <span>{activity.period}</span>
                </div>
                <h3>{activity.title}</h3>
                <p className="role">{activity.role}</p>
                <p>{activity.description}</p>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

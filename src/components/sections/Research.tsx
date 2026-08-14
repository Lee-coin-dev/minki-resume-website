import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import portfolio from '../../data/portfolio.json'
import { Placeholder, Reveal, SectionHeading } from '../ui'

export function Research() {
  const [expanded, setExpanded] = useState<number | null>(0)

  return (
    <section id="research" className="section section-observed research-section">
      <Reveal>
        <SectionHeading number="06" eyebrow="Questions, evidence, writing" title="Research & Publication" />
      </Reveal>

      <div className="research-grid">
        {portfolio.research.map((item, index) => {
          const isOpen = expanded === index
          return (
            <Reveal className="research-card" key={item.title}>
              <Placeholder path={item.media[0]} className="research-cover" />
              <div className="research-copy">
                <p className="eyebrow">{item.publication} · {item.period}</p>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? null : index)}
                >
                  <h3>{item.title}</h3>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="research-detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <p>{item.abstract}</p>
                      <a className="text-link" href={item.link} target="_blank" rel="noreferrer">
                        Read source <span aria-hidden="true">↗</span>
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

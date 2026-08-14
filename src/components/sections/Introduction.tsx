import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import portfolio from '../../data/portfolio.json'
import { Placeholder } from '../ui'

export function Introduction() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const imageY = useTransform(scrollYProgress, [0, 0.18], ['0%', reduceMotion ? '0%' : '13%'])

  return (
    <section id="intro" className="hero section-observed" aria-label="Introduction">
      <motion.div
        className="hero-media"
        style={{ y: imageY }}
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Placeholder path={portfolio.intro.heroImage} />
      </motion.div>

      <div className="hero-topline">
        <span>Portfolio / 2026</span>
        <span>Seoul ↔ Massachusetts</span>
      </div>

      <motion.div
        className="hero-title"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1>
          <span>Minki</span>
          <span className="hero-surname">Suh</span>
        </h1>
      </motion.div>

      <motion.p
        className="hero-bio"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        {portfolio.intro.bio}
      </motion.p>

      <a className="scroll-cue" href="#about" aria-label="Scroll to About me">
        <span>Scroll to discover</span>
        <i aria-hidden="true">↓</i>
      </a>
    </section>
  )
}

import { motion, type HTMLMotionProps } from 'framer-motion'
import { useState, type ReactNode } from 'react'

type RevealProps = HTMLMotionProps<'div'> & {
  children: ReactNode
  delay?: number
}

export function Reveal({ children, delay = 0, className = '', ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

function youtubeEmbedUrl(path: string) {
  const match = path.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/)
  return match ? `https://www.youtube.com/embed/${match[1]}` : null
}

export function Placeholder({
  path,
  className = '',
}: {
  path: string
  className?: string
  index?: string
}) {
  const [failed, setFailed] = useState(false)
  const isPlaceholder = path === 'placeholder' || !path || failed

  if (!isPlaceholder) {
    const src = /^https?:\/\//.test(path)
      ? path
      : `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
    const fileName = path.split('/').pop() ?? 'Portfolio image'
    const embedUrl = youtubeEmbedUrl(path)

    if (embedUrl) {
      return (
        <figure className={`placeholder media-frame ${className}`}>
          <div className="video-embed">
            <iframe
              src={embedUrl}
              title="YouTube video"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </figure>
      )
    }

    return (
      <figure className={`placeholder media-frame ${className}`}>
        <img
          src={src}
          alt={fileName.replace(/\.[^.]+$/, '').replaceAll('-', ' ')}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </figure>
    )
  }

  return (
    <div
      className={`placeholder ${className}`}
      role="img"
      aria-label={`Image placeholder: ${path}`}
    >
      <span className="placeholder-path">{path}</span>
    </div>
  )
}

export function SectionHeading({
  number,
  eyebrow,
  title,
}: {
  number: string
  eyebrow: string
  title: string
}) {
  return (
    <header className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
    </header>
  )
}

import { useState } from 'react'

export const navItems = [
  ['intro', 'Introduction'],
  ['about', 'About me'],
  ['academics', 'Academics'],
  ['activities', 'Activities'],
  ['projects', 'Projects'],
  ['volunteership', 'Volunteership'],
  ['research', 'Research'],
  ['honors', 'Honors'],
  ['contact', 'Contact'],
] as const

export function Navigation({ activeSection }: { activeSection: string }) {
  const [isOpen, setIsOpen] = useState(false)

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <>
      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? 'Close' : 'Index'}
      </button>
      <nav className={`side-nav ${isOpen ? 'is-open' : ''}`} aria-label="Portfolio sections">
        <p className="nav-mark">M/S — 26</p>
        <ol>
          {navItems.map(([id, label], index) => (
            <li key={id}>
              <button
                className={activeSection === id ? 'is-active' : ''}
                type="button"
                onClick={() => goTo(id)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {label}
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}

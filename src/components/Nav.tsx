import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

const LINKS = [
  { id: 'about', label: 'about' },
  { id: 'featured', label: 'projects' },
  { id: 'stack', label: 'stack' },
  { id: 'security', label: 'security' },
  { id: 'contact', label: 'contact' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-base/70 backdrop-blur-md border-b border-line' : ''
      }`}
    >
      <nav className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between">
        <a href="#top" className="mono text-sm font-medium tracking-wide text-ink">
          {profile.initials}
        </a>
        <ul className="hidden sm:flex items-center gap-7 text-sm text-sub">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="mono hover:text-tealL transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

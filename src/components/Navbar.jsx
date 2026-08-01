import { useEffect, useState } from 'react'
import './Navbar.css'

const links = [
  { label: 'Overview', href: '#overview' },
  { label: 'Network', href: '#network' },
  { label: 'ML model', href: '#model' },
  { label: 'Architecture', href: '#architecture' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <nav className={`nav ${scrolled ? 'is-scrolled' : ''}`} aria-label="Primary navigation">
      <div className="nav__inner">
        <a className="nav__brand" href="#top" onClick={() => setOpen(false)}>
          <span className="nav__brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>FloodSense</span>
        </a>

        <button
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          type="button"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span />
          <span />
        </button>

        <div className={`nav__menu ${open ? 'is-open' : ''}`} id="nav-menu">
          <div className="nav__links">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
          <a className="nav__cta" href="#team" onClick={() => setOpen(false)}>
            Meet the team
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </nav>
  )
}

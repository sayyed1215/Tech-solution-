import { useEffect, useState } from 'react'
import { Close, Menu, SJLogo, YouTubeIcon } from './icons.jsx'
import './Navbar.css'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Refurbished', href: '#refurbished' },
  { label: 'Tutorials', href: '#tutorials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="nav">
      <a className="nav__brand" href="#main" aria-label="SJ Tech Solution Pvt Ltd Home">
        <SJLogo className="nav__logo" />
        <span className="nav__brand-copy">
          <span className="nav__brand-name">SJ Tech Solution Pvt Ltd</span>
          <span className="nav__brand-sub">PVT LTD</span>
        </span>
      </a>

      <nav className="nav__pill" aria-label="Primary">
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav__actions">
        <a
          className="btn btn--yt nav__yt"
          href="#subscribe"
          aria-label="Subscribe to SJ Tech Solution Pvt Ltd on YouTube"
        >
          <YouTubeIcon className="nav__yt-icon" />
          <span>Subscribe</span>
        </a>
        <button
          className="nav__burger"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="nav__sheet">
          <ul>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--flame nav__sheet-cta" href="#contact" onClick={() => setOpen(false)}>
            Request Quote
          </a>
        </div>
      )}
    </header>
  )
}

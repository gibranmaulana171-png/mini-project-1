import { useState, useEffect } from 'react'

export default function Navbar({ onDashboard }) {
  const [scrolled, setScrolled]   = useState(false)
  const [hidden, setHidden]       = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [active, setActive]       = useState('home')
  let lastScroll = 0

  useEffect(() => {
    const onScroll = () => {
      const cur = window.scrollY
      setScrolled(cur > 80)
      setHidden(cur > lastScroll && cur > 200)
      lastScroll = cur

      // active section
      const sections = ['home','about','monitoring','gallery','notifikasi','contact']
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 130) {
          setActive(sections[i]); break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'monitoring', label: 'Monitoring' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'notifikasi', label: 'Notifikasi' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}${hidden ? ' hidden' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo" onClick={() => scrollTo('home')} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">✦</span>
          <span className="logo-text">Pesantren<em>Monitor</em></span>
        </div>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          {links.map(l => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`nav-link${active === l.id ? ' active' : ''}`}
                onClick={(e) => { e.preventDefault(); scrollTo(l.id) }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button className="nav-cta" onClick={onDashboard}>Dashboard</button>

        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}

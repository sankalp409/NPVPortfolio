import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ListenPlayer } from './ListenPlayer'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function SiteShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const closeMenu = () => setMenuOpen(false)
  useEffect(() => {
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [location.hash, location.pathname])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-brand-group">
          <Link className="wordmark" to="/" aria-label="Narayan Prasad home" onClick={closeMenu}>
            <span className="wordmark-mark">NP</span>
            <span className="wordmark-name">NARAYAN<br />PRASAD</span>
          </Link>
          <ListenPlayer />
        </div>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {links.map(({ to, label, end }, index) => (
            <NavLink key={to} to={to} end={end} onClick={closeMenu} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <span>{index + 1}.</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main" key={location.pathname}><Outlet /></main>
    </>
  )
}

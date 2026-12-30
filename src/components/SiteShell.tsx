import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ListenPlayer } from './ListenPlayer'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/updates', label: 'Latest Updates' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]
const currentYear = new Date().getFullYear()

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
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} onClick={closeMenu} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {label}
              {label === 'Latest Updates' && <span className="nav-new" aria-label="new section">NEW</span>}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main" key={location.pathname}><Outlet /></main>
      <Footer />
    </>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/" className="footer-signature">NP<span> / ENGINEERING NOTES</span></Link>
      <p>Electronics · Embedded systems · Greater Noida, India</p>
      <div className="footer-bottom">
        <span>© {currentYear} Narayan Prasad</span>
        <span>BUILT WITH CURIOSITY / DOCUMENTED WITH CARE</span>
        <Link to="/contact">Get in touch <ArrowUpRight size={13} /></Link>
      </div>
    </footer>
  )
}

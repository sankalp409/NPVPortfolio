import { useLayoutEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { ListenPlayer } from './ListenPlayer'
import type { ExplorationDeckId } from '../data/types'

const links = [
  { to: '/', label: 'Home', end: true, sectionLink: false },
  { to: '/about', label: 'About', sectionLink: false },
  { to: '/#exploration-title', label: 'Project', sectionLink: true },
  { to: '/contact', label: 'Contact', sectionLink: false },
]

export function SiteShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDecks, setActiveDecks] = useState<ExplorationDeckId[]>([])
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return window.localStorage.getItem('npv-theme') === 'dark' ? 'dark' : 'light'
    } catch (error) {
      console.error('Theme preference could not be read:', error)
      return 'light'
    }
  })
  const location = useLocation()
  const navigationType = useNavigationType()
  const scrollPositions = useRef(new Map<string, number>())
  const closeMenu = () => setMenuOpen(false)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem('npv-theme', theme)
    } catch (error) {
      console.error('Theme preference could not be saved:', error)
    }
  }, [theme])

  useLayoutEffect(() => {
    const saveScrollPosition = () => scrollPositions.current.set(location.key, window.scrollY)
    window.addEventListener('scroll', saveScrollPosition, { passive: true })

    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else if (navigationType === 'POP') window.scrollTo(0, scrollPositions.current.get(location.key) ?? 0)
    else window.scrollTo(0, 0)

    return () => window.removeEventListener('scroll', saveScrollPosition)
  }, [location.hash, location.key, location.pathname, navigationType])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="theme-layer">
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
            <button
              className="nav-theme-toggle"
              type="button"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              aria-pressed={theme === 'dark'}
              onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
              <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
            </button>
            {links.map(({ to, label, end, sectionLink }, index) => {
              const content = (
                <>
                  <span>{index + 1}.</span>
                  <span>{label}</span>
                </>
              )

              return sectionLink
                ? <Link key={to} to={to} onClick={closeMenu} className="nav-link">{content}</Link>
                : <NavLink key={to} to={to} end={end} onClick={closeMenu} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>{content}</NavLink>
            })}
          </nav>
        </header>
        <main id="main" key={location.pathname}>
          <Outlet context={{ activeDecks, setActiveDecks }} />
        </main>
      </div>
    </>
  )
}

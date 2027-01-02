import { useLayoutEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import type { ExplorationDeckId, InterestCategory } from '../data/types'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Project' },
  { to: '/contact', label: 'Contact' },
]

export function SiteShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDecks, setActiveDecks] = useState<ExplorationDeckId[]>([])
  const [projectCategory, setProjectCategory] = useState<'All' | InterestCategory>('All')
  const [projectSearch, setProjectSearch] = useState('')
  const [theme, setTheme] = useState<'light' | 'dark' | 'custom'>(() => {
    try {
      const savedTheme = window.localStorage.getItem('npv-theme')
      return savedTheme === 'dark' || savedTheme === 'custom' ? savedTheme : 'light'
    } catch (error) {
      console.error('Theme preference could not be read:', error)
      return 'light'
    }
  })
  const location = useLocation()
  const navigationType = useNavigationType()
  const scrollPositions = useRef(new Map<string, number>())
  const pageBackground = location.pathname === '/'
    ? 'home'
    : location.pathname === '/about'
      ? 'about'
      : location.pathname === '/contact'
        ? 'contact'
        : location.pathname === '/projects'
          ? 'projects'
          : location.pathname.startsWith('/projects/')
            ? 'project'
            : 'home'
  const closeMenu = () => setMenuOpen(false)
  const cycleTheme = () => {
    setTheme((current) => current === 'light' ? 'dark' : current === 'dark' ? 'custom' : 'light')
  }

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
      <div className="theme-layer" data-page={pageBackground}>
        <header className="site-header">
          <div className="header-brand-group">
            <Link className="wordmark" to="/" aria-label="Narayan Prasad home" onClick={closeMenu}>
              <span className="wordmark-mark">NP</span>
              <span className="wordmark-name">VISHWAKARMA</span>
            </Link>
            <button
              className="nav-theme-toggle"
              type="button"
              aria-label="Cycle page appearance"
              aria-pressed={theme !== 'light'}
              onClick={cycleTheme}
            >
              <span>TUNE</span>
            </button>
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
        <main id="main" key={location.pathname}>
          <Outlet context={{ activeDecks, setActiveDecks, projectCategory, setProjectCategory, projectSearch, setProjectSearch }} />
        </main>
      </div>
    </>
  )
}

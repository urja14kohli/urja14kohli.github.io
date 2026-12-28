import { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import So101 from './pages/So101'
import Research from './pages/Research'
import Projects from './pages/Projects'
import NotFound from './pages/NotFound'
import { profile } from './data/profile'
import ThemeToggle from './components/ThemeToggle'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const NAV = [
  ['About', '/'],
  ['Research', '/research'],
  ['Projects', '/projects'],
] as const

function SiteNav() {
  return (
    <header className="site-nav">
      <nav className="wrap nav-inner" aria-label="Main">
        <Link to="/" className="nav-name">{profile.name}</Link>
        <div className="nav-right">
          <ul>
            {NAV.map(([label, to]) => (
              <li key={to}><NavLink to={to} end={to === '/'}>{label}</NavLink></li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <ScrollToTop />
      <SiteNav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<Research />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/so101-arm" element={<So101 />} />
          <Route path="/projects/so101-arm/:chapter" element={<So101 />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer wrap">
        <span>© {new Date().getFullYear()} {profile.name} · Stanford, CA</span>
        <span className="footer-links">
          {profile.links.map((l) => (
            <a key={l.href} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              {l.label}
            </a>
          ))}
        </span>
      </footer>
    </>
  )
}

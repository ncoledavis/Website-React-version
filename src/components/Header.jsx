import { Link, useLocation } from 'react-router-dom'
import './Header.css'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Me' },
  { path: '/github', label: 'GitHub' },
  { path: '/blog', label: 'Blog' },
]

function Header() {
  const location = useLocation()

  return (
    <header className="site-header">
      <nav className="site-nav">
        <Link to="/" className="site-nav-logo">
          <span className="logo-accent">N</span>athaniel Cole Davis
        </Link>
        <ul className="site-nav-links">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={location.pathname === item.path ? 'active' : ''}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header

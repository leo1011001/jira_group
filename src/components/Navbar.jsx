import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsMobileMenuOpen(false)
  }

  const isActive = (path) => {
    return location.pathname === path
  }

  const getNavLinks = () => {
    const baseLinks = [
      { to: '/', label: 'Home' },
      { to: '/requests', label: 'Browse Requests' }
    ]

    if (!user) {
      return [
        ...baseLinks,
        { to: '/login', label: 'Login' },
        { to: '/register', label: 'Register' }
      ]
    }

    switch (user.role) {
      case 'client':
        return [
          ...baseLinks,
          { to: '/requests?my=true', label: 'My Requests' },
          { to: '/requests/new', label: 'Post Request' },
          { type: 'logout', label: 'Logout' }
        ]
      case 'provider':
        return [
          ...baseLinks,
          { to: '/requests?offers=true', label: 'My Offers' },
          { type: 'logout', label: 'Logout' }
        ]
      case 'admin':
        return [
          ...baseLinks,
          { to: '/admin', label: 'Admin Panel' },
          { type: 'logout', label: 'Logout' }
        ]
      default:
        return [...baseLinks, { type: 'logout', label: 'Logout' }]
    }
  }

  const navLinks = getNavLinks()

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <Link to="/" className={styles.logo} onClick={() => setIsMobileMenuOpen(false)}>
          LocalFix
        </Link>

        <button
          className={styles.mobileMenuButton}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </button>

        <ul className={`${styles.navMenu} ${isMobileMenuOpen ? styles.active : ''}`}>
          {navLinks.map((link, index) => (
            <li key={index} className={styles.navItem}>
              {link.type === 'logout' ? (
                <button
                  onClick={handleLogout}
                  className={`${styles.navLink} ${styles.logoutButton}`}
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  to={link.to}
                  className={`${styles.navLink} ${isActive(link.to) ? styles.active : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {user && (
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user.name}</span>
            <span className={`${styles.roleBadge} ${styles[user.role]}`}>
              {user.role}
            </span>
          </div>
        )}
      </div>
    </nav>
  )
}

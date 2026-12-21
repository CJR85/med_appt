import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AUTH_STATE_CHANGED,
  clearAuthSession,
  hasAuthSession,
} from '../../auth'
import './Navbar.css'

function getUsernameFromEmail() {
  const email = sessionStorage.getItem('email') || ''
  return email.split('@')[0]
}

function Navbar() {
  const [isMenuActive, setIsMenuActive] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(hasAuthSession)
  const [username, setUsername] = useState(getUsernameFromEmail)
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    function syncAuthState() {
      setIsAuthenticated(hasAuthSession())
      setUsername(getUsernameFromEmail())
    }

    window.addEventListener(AUTH_STATE_CHANGED, syncAuthState)
    return () => window.removeEventListener(AUTH_STATE_CHANGED, syncAuthState)
  }, [])

  function handleClick() {
    setIsMenuActive((isActive) => !isActive)
  }

  function handleLogout() {
    setIsAccountMenuOpen(false)
    clearAuthSession()
    setIsAuthenticated(false)
    setUsername('')
    navigate('/')
  }

  function handleAccountMenuKeyDown(event) {
    if (event.key === 'Escape') {
      setIsAccountMenuOpen(false)
    }
  }

  return (
    <div>
      <nav>
        <div className="nav__logo">
          <Link to="/">
            StayHealthy
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="26"
              width="26"
              viewBox="0 0 1000 1000"
              style={{ fill: '#3685fb' }}
            >
              <title>Doctor With Stethoscope</title>
              <g>
                <g>
                  <path d="M499.8,10c91.7,0,166,74.3,166,166c0,91.7-74.3,166-166,166c-91.7,0-166-74.3-166-166C333.8,84.3,408.1,10,499.8,10z" />
                  <path d="M499.8,522.8c71.2,0,129.1-58.7,129.1-129.1H370.6C370.6,464.1,428.6,522.8,499.8,522.8z" />
                  <path d="M693.2,395c-0.7,94.9-70.3,173.7-160.8,188.9v155.9c0,80.3-60.7,150.8-140.8,155.3c-83,4.7-152.7-58.9-157.6-139.7c-22-12.8-35.6-38.5-30.3-66.7c4.7-25.1,25.5-45.6,50.8-49.9c39.7-6.7,74.1,23.7,74.1,62.1c0,23-12.3,43-30.7,54.1c4.7,45.4,45.1,80.4,92.6,76z" />
                </g>
              </g>
            </svg>
          </Link>
          <span>.</span>
        </div>

        <div className="nav__icon" onClick={handleClick}>
          <i className={`fa ${isMenuActive ? 'fa-times' : 'fa-bars'}`} />
        </div>

        <ul className={`nav__links${isMenuActive ? ' active' : ''}`}>
          <li className="link">
            <Link to="/">Home</Link>
          </li>
          <li className="link">
            <span className="nav__placeholder" aria-disabled="true">
              Appointments
            </span>
          </li>
          {isAuthenticated ? (
            <li
              className="link nav__user"
              onKeyDown={handleAccountMenuKeyDown}
            >
              <button
                type="button"
                className="nav__account-toggle"
                aria-expanded={isAccountMenuOpen}
                aria-haspopup="menu"
                onClick={() => setIsAccountMenuOpen((isOpen) => !isOpen)}
              >
                <span className="nav__account-avatar" aria-hidden="true">
                  {(username[0] || 'U').toUpperCase()}
                </span>
                <span>Welcome, {username || 'User'}</span>
                <span className="nav__account-chevron" aria-hidden="true">
                  ▾
                </span>
              </button>
              {isAccountMenuOpen && (
                <ul className="nav__account-menu" role="menu">
                  <li role="none">
                    <Link
                      to="/profile"
                      role="menuitem"
                      onClick={() => setIsAccountMenuOpen(false)}
                    >
                      My profile
                    </Link>
                  </li>
                  <li role="none">
                    <Link
                      to="/reports"
                      role="menuitem"
                      onClick={() => setIsAccountMenuOpen(false)}
                    >
                      Your Reports
                    </Link>
                  </li>
                  <li role="none">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              )}
            </li>
          ) : (
            <>
              <li className="link">
                <Link to="/signup" className="btn1">
                  Sign Up
                </Link>
              </li>
              <li className="link">
                <Link to="/login" className="btn1">
                  Login
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </div>
  )
}

export default Navbar

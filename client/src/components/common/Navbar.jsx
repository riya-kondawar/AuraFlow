// src/components/common/Navbar.jsx
import { Link, useLocation } from 'react-router-dom';
import { FiLogOut, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';
import '../../styles/common/Navbar.css';

export default function Navbar({ currentUser, onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActiveLink = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" onClick={closeMenu}>AuraFlow</Link>
        </div>

        <button
          className="navbar-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          {currentUser ? (
            <>
              <Link
                to="/"
                className={`nav-link ${isActiveLink('/')}`}
                id='home-btn'
                onClick={closeMenu}
              >
                Home
              </Link>
              <Link
                to="/dashboard"
                className={`nav-link ${isActiveLink('/dashboard')}`}
                id='dashboard-btn'
                onClick={closeMenu}
              >
                Dashboard
              </Link>
              <Link
                to="/analyze"
                className={`nav-link ${isActiveLink('/analyze')}`}
                id='analyze-btn'
                onClick={closeMenu}
              >
                Analyze
              </Link>
              <Link
                to="/history"
                className={`nav-link ${isActiveLink('/history')}`}
                id='history-btn'
                onClick={closeMenu}
              >
                History
              </Link>
              <span className="navbar-user">
                <FiUser />
                {currentUser.email}
                {/* {currentUser.name} */}
              </span>
              <button onClick={() => { onLogout(); closeMenu(); }} className="logout-btn">
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <Link to="/auth" className='login-btn' id="login-btn" onClick={closeMenu}>
              Login / Register
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

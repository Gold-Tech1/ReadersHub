import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Check login state on mount
  useEffect(() => {
    const accessToken = localStorage.getItem('access');
    setIsLoggedIn(!!accessToken);
  }, []);

  // ✅ Update login state whenever token changes
  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem('access');
      setIsLoggedIn(!!token);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    setIsLoggedIn(false);
    navigate('/login');
  };

  // ✅ Load saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.classList.add('dark-theme');
    }
  }, []);

  // ✅ Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setIsMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.body.classList.toggle('dark-theme', newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  const handleLinkClick = () => {
    if (isMobileOpen) setIsMobileOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      handleLinkClick();
    }
  };

  return (
    <nav className={`navbar ${darkMode ? 'dark' : ''}`}>
      <button
        className="mobile-menu-btn"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        aria-label="Toggle menu"
        aria-expanded={isMobileOpen}
      >
        ☰
      </button>

      <div className="nav-logo">
        <Link to="/" className="logo-link" onClick={handleLinkClick}>
          <img src="/logo.png" alt="ReadersHub Logo" className="logo-image" />
          <span className="logo-text">ReadersHub</span>
        </Link>
      </div>

      <form className="search-container" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search books, authors..."
          className="search-bar"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search books and authors"
        />
        <button className="search-btn" aria-label="Search" type="submit">
          🔍
        </button>
      </form>

      <ul className={`nav-links ${isMobileOpen ? 'show' : ''}`}>
        <li>
          <Link
            to="/library"
            aria-current={location.pathname === '/library' ? 'page' : undefined}
            className={`nav-link ${location.pathname === '/library' ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            Library
          </Link>
        </li>
        <li>
          <Link
            to="/aboutus"
            aria-current={location.pathname === '/aboutus' ? 'page' : undefined}
            className={`nav-link ${location.pathname === '/aboutus' ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            About Us
          </Link>
        </li>
        <li>
          <Link
            to="/learn"
            aria-current={location.pathname === '/learn' ? 'page' : undefined}
            className={`nav-link ${location.pathname === '/learn' ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            Learn
          </Link>
        </li>
      </ul>

      <div className="nav-auth">
        <button
          onClick={toggleTheme}
          className="theme-toggle"
          aria-label="Toggle dark mode"
          type="button"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        {!isLoggedIn ? (
          <>
            <Link to="/login" onClick={handleLinkClick}>
              <button className="login-btn" type="button">Login</button>
            </Link>
            <Link to="/register" onClick={handleLinkClick}>
              <button className="signup-btn" type="button">Sign up</button>
            </Link>
          </>
        ) : (
          <>
            <Link to="/profile" onClick={handleLinkClick}>
              <button className="profile-btn" type="button">👤 Profile</button>
            </Link>
            <button
              className="logout-btn"
              type="button"
              onClick={handleLogout}
            >
              🚪 Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

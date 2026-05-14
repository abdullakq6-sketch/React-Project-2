import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'; // useLocation add kiya
import { useTheme } from './ThemeContext';

const Navbar = () => {
  const { theme, setTheme, themeName } = useTheme();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation(); // Yeh current URL check karega

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 768) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;

  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: isMobile ? '15px 20px' : '20px 50px',
    backgroundColor: theme.nav,
    color: '#fff',
    alignItems: 'center',
    borderBottom: `3px solid ${theme.accent}`,
    position: 'relative',
    zIndex: 1000,
    transition: 'all 0.3s ease'
  };

  const menuStyle = {
    display: isMobile ? (isMenuOpen ? 'flex' : 'none') : 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    position: isMobile ? 'absolute' : 'static',
    top: '100%',
    left: 0,
    width: isMobile ? '100%' : 'auto',
    backgroundColor: theme.nav,
    padding: isMobile ? '20px' : '0',
    gap: '20px',
    alignItems: 'center',
    borderBottom: isMobile ? `2px solid ${theme.accent}` : 'none',
    transition: '0.3s ease'
  };

  const hamburgerStyle = {
    display: isMobile ? 'flex' : 'none',
    flexDirection: 'column',
    cursor: 'pointer',
    gap: '5px'
  };

  const barStyle = {
    width: '25px',
    height: '3px',
    backgroundColor: theme.accent,
    transition: '0.3s'
  };

  // Helper function to handle Active Styles
  const getLinkStyle = (path) => ({
    color: location.pathname === path ? theme.accent : '#fff', // Agar path match kare toh Gold, warna White
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: isMobile ? '16px' : '18px',
    transition: '0.3s'
  });

  const buttonStyle = {
    backgroundColor: theme.accent,
    color: theme.nav,
    border: 'none',
    padding: '8px 15px',
    cursor: 'pointer',
    fontWeight: 'bold',
    borderRadius: '5px',
    textTransform: 'uppercase'
  };

  return (
    <nav style={navStyle}>
      <h1 style={{ margin: 0, fontSize: isMobile ? '20px' : '28px', letterSpacing: '2px', fontWeight: '900' }}>
        NAVY FORCES
      </h1>

      {/* Hamburger Icon */}
      <div style={hamburgerStyle} onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <div style={{ ...barStyle, transform: isMenuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none' }}></div>
        <div style={{ ...barStyle, opacity: isMenuOpen ? 0 : 1 }}></div>
        <div style={{ ...barStyle, transform: isMenuOpen ? 'rotate(-45deg) translate(5px, -7px)' : 'none' }}></div>
      </div>

      {/* Navigation Links */}
      <div style={menuStyle}>
        <Link to="/" style={getLinkStyle('/')} onClick={() => setIsMenuOpen(false)}>Fleet</Link>
        <Link to="/about" style={getLinkStyle('/about')} onClick={() => setIsMenuOpen(false)}>About</Link>
        <Link to="/contact" style={getLinkStyle('/contact')} onClick={() => setIsMenuOpen(false)}>Contact</Link>
        <Link to="/privacy" style={getLinkStyle('/privacy')} onClick={() => setIsMenuOpen(false)}>Privacy</Link>
        
        <button 
          onClick={() => setTheme(themeName === 'navy' ? 'stealth' : 'navy')} 
          style={buttonStyle}
        >
          {themeName === 'navy' ? 'STEALTH' : 'NAVY'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
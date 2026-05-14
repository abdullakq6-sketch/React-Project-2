import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from './ThemeContext'; // Context ko import kiya

const Navbar = () => {
  const { theme, setTheme } = useTheme(); // Context se values nikali

  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '20px 50px',
    backgroundColor: theme.nav, // Dynamic color
    color: '#fff',
    alignItems: 'center',
    borderBottom: `3px solid ${theme.accent}`, // Dynamic border
    transition: 'all 0.3s ease'
  };

  const linkStyle = { 
    color: '#fff', 
    textDecoration: 'none', 
    margin: '0 15px',
    fontWeight: 'bold',
    fontSize: '18px'
  };

  const buttonStyle = {
    backgroundColor: theme.accent,
    color: theme.nav,
    border: 'none',
    padding: '8px 15px',
    marginLeft: '15px',
    cursor: 'pointer',
    fontWeight: 'bold',
    borderRadius: '5px',
    fontSize: '14px',
    textTransform: 'uppercase'
  };

  return (
    <nav style={navStyle}>
      <h1 style={{ margin: 0, letterSpacing: '2px', fontWeight: '900' }}>NAVY FORCES</h1>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Link to="/" style={linkStyle}>Fleet</Link>
        <Link to="/about" style={linkStyle}>About Mission</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
        <Link to="/privacy" style={linkStyle}>Privacy</Link>
        
        {/* Theme Change Button */}
        <button 
          onClick={() => setTheme('stealth')} 
          style={buttonStyle}
        >
          Stealth Mode
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
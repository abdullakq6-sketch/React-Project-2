import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '20px 50px',
    backgroundColor: '#001f3f',
    color: '#fff',
    alignItems: 'center',
    borderBottom: '3px solid #f1c40f'
  };

  const linkStyle = { 
    color: '#fff', 
    textDecoration: 'none', 
    margin: '0 15px',
    fontWeight: 'bold', // Font bold kar diya
    fontSize: '18px'
  };

  return (
    <nav style={navStyle}>
      <h1 style={{ margin: 0, letterSpacing: '2px', fontWeight: '900' }}>NAVY FORCES</h1>
      <div>
        <Link to="/" style={linkStyle}>Fleet</Link>
        <Link to="/about" style={linkStyle}>About Mission</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
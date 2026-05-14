import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from './ThemeContext'; 

const Footer = () => {
  const { theme, setTheme } = useTheme(); 

  const footerStyle = {
    backgroundColor: theme.nav,
    color: '#fff',
    padding: '50px 20px 20px 20px',
    borderTop: `5px solid ${theme.accent}`, 
    marginTop: 'auto',
    transition: 'all 0.3s ease'
  };

  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    maxWidth: '1200px',
    margin: '0 auto',
    gap: '30px'
  };

  const sectionStyle = {
    flex: '1',
    minWidth: '250px',
    marginBottom: '20px'
  };

  const headingStyle = {
    color: theme.accent, 
    fontSize: '18px',
    marginBottom: '15px',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  };

  const linkStyle = {
    color: '#ccc',
    textDecoration: 'none',
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    transition: '0.3s'
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={sectionStyle}>
          <h3 style={headingStyle}>Navy Forces</h3>
          <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#ccc' }}>
            Protecting international waters and ensuring global security through 
            innovation, leadership, and maritime excellence.
          </p>
          <button 
            onClick={() => setTheme('navy')} 
            style={{
              backgroundColor: 'transparent',
              color: theme.accent,
              border: `1px solid ${theme.accent}`,
              padding: '5px 10px',
              cursor: 'pointer',
              marginTop: '10px',
              fontSize: '12px',
              fontWeight: 'bold'
            }}
          >
            RESTORE NAVY MODE
          </button>
        </div>

        <div style={sectionStyle}>
          <h3 style={headingStyle}>Navigation</h3>
          <Link to="/" style={linkStyle}>• Fleet Gallery</Link>
          <Link to="/about" style={linkStyle}>• Mission Details</Link>
          <Link to="/contact" style={linkStyle}>• Recruitment</Link>
          <Link to="/privacy" style={linkStyle}>• Privacy Policy</Link>
        </div>

        <div style={sectionStyle}>
          <h3 style={headingStyle}>Contact Us</h3>
          <p style={{ fontSize: '14px', color: '#ccc' }}>📍 Naval HQ, Sector 7, Maritime City</p>
          <p style={{ fontSize: '14px', color: '#ccc' }}>📞 +1 (555) NAVY-000</p>
          <p style={{ fontSize: '14px', color: '#ccc' }}>✉️ info@navyforces.gov</p>
        </div>
      </div>

      <div style={{ 
        textAlign: 'center', 
        borderTop: '1px solid rgba(255,255,255,0.1)', 
        marginTop: '30px', 
        paddingTop: '20px',
        fontSize: '13px',
        color: '#888'
      }}>
        <p>&copy; 2026 Naval Defense Forces. All Rights Reserved. | <b>Honor • Courage • Commitment</b></p>
      </div>
    </footer>
  );
};

export default Footer;
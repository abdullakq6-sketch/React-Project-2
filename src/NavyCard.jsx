import React, { useState, useEffect } from 'react';
import { useTheme } from './ThemeContext';

const NavyCard = ({ item }) => {
  const [showModal, setShowModal] = useState(false);
  const { theme } = useTheme();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isSmallMobile = windowWidth <= 480;

  const cardStyle = {
    width: isSmallMobile ? '90%' : '300px',
    border: `2px solid ${theme.nav}`,
    margin: '20px',
    borderRadius: '12px',
    overflow: 'hidden',
    backgroundColor: theme.card,
    boxShadow: theme.name === 'stealth' ? `0 8px 15px ${theme.accent}22` : '0 10px 20px rgba(0,0,0,0.15)',
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    color: theme.text,
    cursor: 'pointer'
  };

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0, left: 0, width: '100%', height: '100%',
    backgroundColor: 'rgba(0,0,0,0.85)',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    zIndex: 2000,
    padding: '10px'
  };

  const modalContentStyle = {
    backgroundColor: theme.card,
    color: theme.text,
    padding: isSmallMobile ? '20px' : '30px',
    borderRadius: '10px',
    maxWidth: '500px',
    width: '100%',
    textAlign: 'center',
    maxHeight: '90vh',
    overflowY: 'auto',
    border: `2px solid ${theme.accent}`
  };

  return (
    <>
      <style>{`
        .navy-card:hover {
          transform: translateY(-12px);
          box-shadow: ${theme.name === 'stealth' 
            ? `0 15px 30px ${theme.accent}44` 
            : '0 20px 40px rgba(0,0,0,0.3)'} !important;
        }
        .navy-card img {
          transition: transform 0.5s ease;
        }
        .navy-card:hover img {
          transform: scale(1.05);
        }
      `}</style>

      <div style={cardStyle} className="navy-card" onClick={() => setShowModal(true)}>
        <div style={{ overflow: 'hidden', height: '200px' }}>
          <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ padding: '20px' }}>
          <span style={{ 
            backgroundColor: theme.accent, 
            color: theme.nav, 
            padding: '4px 12px', 
            fontSize: '11px', 
            fontWeight: 'bold', 
            borderRadius: '20px' 
          }}>
            {item.category}
          </span>
          <h3 style={{ color: theme.name === 'stealth' ? theme.accent : theme.nav, margin: '10px 0' }}>{item.name}</h3>
          <p style={{ color: theme.text, fontSize: '14px', height: '60px', opacity: 0.8 }}>{item.description}</p>
          <button 
            style={{ 
              backgroundColor: theme.nav, 
              color: '#fff', 
              border: `1px solid ${theme.accent}`, 
              padding: '12px', 
              width: '100%', 
              marginTop: '15px', 
              cursor: 'pointer', 
              fontWeight: 'bold', 
              borderRadius: '5px' 
            }}>
            VIEW DETAILS
          </button>
        </div>
      </div>

      {showModal && (
        <div style={modalOverlayStyle} onClick={(e) => { e.stopPropagation(); setShowModal(false); }}>
          <div style={modalContentStyle} onClick={e => e.stopPropagation()}>
            <h2 style={{ color: theme.accent }}>{item.name}</h2>
            <img src={item.image} alt={item.name} style={{ width: '100%', borderRadius: '8px', marginBottom: '15px', maxHeight: '250px', objectFit: 'cover' }} />
            <p><strong>Category:</strong> {item.category}</p>
            <p style={{ lineHeight: '1.6', fontSize: isSmallMobile ? '14px' : '16px' }}>
              {item.description} This asset plays a vital role in maintaining maritime security and global peace operations.
            </p>
            <button 
              onClick={() => setShowModal(false)}
              style={{ 
                backgroundColor: theme.accent, 
                color: theme.nav, 
                border: 'none', 
                padding: '12px 25px', 
                cursor: 'pointer', 
                fontWeight: 'bold', 
                marginTop: '15px',
                borderRadius: '5px'
              }}>
              CLOSE
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default NavyCard;
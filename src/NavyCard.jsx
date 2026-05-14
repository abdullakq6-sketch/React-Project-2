import React, { useState } from 'react';

const NavyCard = ({ item }) => {
  const [showModal, setShowModal] = useState(false);

  const cardStyle = {
    width: '300px',
    border: '2px solid #001f3f',
    margin: '20px',
    borderRadius: '12px',
    overflow: 'hidden',
    backgroundColor: '#fff',
    boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
    transition: 'transform 0.3s ease'
  };

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0, left: 0, width: '100%', height: '100%',
    backgroundColor: 'rgba(0,0,0,0.8)',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    zIndex: 1000
  };

  const modalContentStyle = {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '10px',
    maxWidth: '500px',
    width: '90%',
    textAlign: 'center'
  };

  return (
    <>
      <div style={cardStyle}>
        <img src={item.image} alt={item.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
        <div style={{ padding: '20px' }}>
          <span style={{ backgroundColor: '#f1c40f', color: '#001f3f', padding: '4px 12px', fontSize: '11px', fontWeight: 'bold', borderRadius: '20px' }}>{item.category}</span>
          <h3 style={{ color: '#001f3f', margin: '10px 0' }}>{item.name}</h3>
          <p style={{ color: '#444', fontSize: '14px', height: '60px' }}>{item.description}</p>
          <button 
            onClick={() => setShowModal(true)}
            style={{ backgroundColor: '#001f3f', color: 'white', border: 'none', padding: '12px', width: '100%', marginTop: '15px', cursor: 'pointer', fontWeight: 'bold', borderRadius: '5px' }}>
            VIEW SHIP DETAILS
          </button>
        </div>
      </div>

      {/* Details Modal */}
      {showModal && (
        <div style={modalOverlayStyle} onClick={() => setShowModal(false)}>
          <div style={modalContentStyle} onClick={e => e.stopPropagation()}>
            <h2 style={{ color: '#001f3f' }}>{item.name}</h2>
            <img src={item.image} alt={item.name} style={{ width: '100%', borderRadius: '8px', marginBottom: '15px' }} />
            <p><strong>Category:</strong> {item.category}</p>
            <p style={{ lineHeight: '1.6' }}>{item.description} This asset plays a vital role in maintaining maritime security and global peace operations.</p>
            <button 
              onClick={() => setShowModal(false)}
              style={{ backgroundColor: '#f1c40f', border: 'none', padding: '10px 20px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}>
              CLOSE
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default NavyCard;
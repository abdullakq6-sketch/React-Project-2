import React from 'react';

const Contact = () => {
  const containerStyle = {
    padding: '60px 20px',
    maxWidth: '800px',
    margin: '0 auto',
    color: '#001f3f'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    margin: '10px 0',
    border: '1px solid #ccc',
    borderRadius: '4px'
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: 'center', borderBottom: '3px solid #f1c40f', paddingBottom: '10px' }}>Contact Naval Command</h1>
      <p style={{ textAlign: 'center', marginBottom: '30px' }}>For official inquiries, recruitment, or strategic partnerships.</p>
      
      <form style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
        <label>Full Name</label>
        <input type="text" placeholder="Enter your name" style={inputStyle} />
        
        <label>Email Address</label>
        <input type="email" placeholder="email@navy.gov" style={inputStyle} />
        
        <label>Message</label>
        <textarea rows="5" placeholder="How can we help you?" style={inputStyle}></textarea>
        
        <button type="submit" style={{ backgroundColor: '#001f3f', color: '#fff', border: 'none', padding: '15px 30px', width: '100%', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
          SEND MESSAGE
        </button>
      </form>
    </div>
  );
};

export default Contact;
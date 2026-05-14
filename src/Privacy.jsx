import React from 'react';

const Privacy = () => {
  const containerStyle = {
    padding: '60px 20px',
    maxWidth: '900px',
    margin: '0 auto',
    color: '#333',
    lineHeight: '1.8'
  };

  const sectionStyle = {
    marginBottom: '30px',
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
  };

  const headingStyle = {
    color: '#001f3f',
    borderLeft: '5px solid #f1c40f',
    paddingLeft: '15px',
    marginBottom: '15px'
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: 'center', color: '#001f3f', marginBottom: '40px' }}>Privacy & Policy</h1>
      
      <div style={sectionStyle}>
        <h3 style={headingStyle}>1. Data Collection</h3>
        <p>
          We value your privacy. Any information collected through the Naval Command portal is used strictly for 
          official communication, recruitment verification, and security purposes. We do not sell or share 
          your personal data with third-party marketing agencies.
        </p>
      </div>

      <div style={sectionStyle}>
        <h3 style={headingStyle}>2. Security Protocols</h3>
        <p>
          Being a defense-oriented platform, we implement high-level encryption to protect your interaction 
          with our servers. All sensitive data is stored behind secure firewalls and monitored 24/7.
        </p>
      </div>

      <div style={sectionStyle}>
        <h3 style={headingStyle}>3. Cookies Policy</h3>
        <p>
          Our website uses minor cookies to enhance user experience and analyze fleet traffic patterns. 
          By using this site, you consent to our use of these technical cookies.
        </p>
      </div>

      <div style={sectionStyle}>
        <h3 style={headingStyle}>4. Official Disclaimer</h3>
        <p>
          The information provided on this portal is for educational and informational purposes. 
          Unauthorized attempts to access classified directories are strictly prohibited under maritime law.
        </p>
      </div>
    </div>
  );
};

export default Privacy;
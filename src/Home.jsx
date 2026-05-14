import React from 'react';
import { navyData } from './data';
import NavyCard from './NavyCard';
import { useTheme } from './ThemeContext'; 

const Home = () => {
  const { theme } = useTheme(); 

  const mainStyle = {
    backgroundColor: theme.bg, 
    minHeight: '100vh',
    padding: '50px 20px',
    transition: 'background-color 0.4s ease'
  };

  return (
    <div style={mainStyle}>
      <header style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ 
          color: theme.nav, 
          fontSize: '40px', 
          textTransform: 'uppercase',
          transition: 'color 0.4s ease'
        }}>
          Naval Fleet & Command
        </h2>
        <div style={{ 
          width: '80px', 
          height: '4px', 
          backgroundColor: theme.accent, 
          margin: '10px auto',
          transition: 'background-color 0.4s ease'
        }}></div>
      </header>
      
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        maxWidth: '1200px', 
        margin: '0 auto' 
      }}>
        {navyData.map((dataItem) => (
          <NavyCard key={dataItem.id} item={dataItem} />
        ))}
      </div>
    </div>
  );
};

export default Home;
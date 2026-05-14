import React from 'react';
import { navyData } from './data';
import NavyCard from './NavyCard';
import { useTheme } from './ThemeContext'; // Theme connect kiya

const Home = () => {
  const { theme } = useTheme(); // Global theme values uthayi

  const mainStyle = {
    backgroundColor: theme.bg, // Dynamic background
    minHeight: '100vh',
    padding: '50px 20px',
    transition: 'background-color 0.4s ease' // Smooth transition effect
  };

  return (
    <div style={mainStyle}>
      <header style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ 
          color: theme.nav, // Dynamic heading color
          fontSize: '40px', 
          textTransform: 'uppercase',
          transition: 'color 0.4s ease'
        }}>
          Naval Fleet & Command
        </h2>
        <div style={{ 
          width: '80px', 
          height: '4px', 
          backgroundColor: theme.accent, // Dynamic underline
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
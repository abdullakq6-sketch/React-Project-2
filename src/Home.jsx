import React from 'react';
import { navyData } from './data';
import NavyCard from './NavyCard'; // Naya name yahan use ho raha hai

const Home = () => {
  const mainStyle = {
    backgroundColor: '#e6e9ed',
    minHeight: '100vh',
    padding: '50px 20px'
  };

  return (
    <div style={mainStyle}>
      <header style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ color: '#001f3f', fontSize: '40px', textTransform: 'uppercase' }}>
          Naval Fleet & Command
        </h2>
        <div style={{ width: '80px', height: '4px', backgroundColor: '#f1c40f', margin: '10px auto' }}></div>
      </header>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        {navyData.map((dataItem) => (
          <NavyCard key={dataItem.id} item={dataItem} />
        ))}
      </div>
    </div>
  );
};

export default Home;
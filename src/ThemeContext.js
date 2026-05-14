import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Theme state: 'navy' (default) ya 'stealth' (dark)
  const [theme, setTheme] = useState('navy');

  const colors = {
    navy: {
      bg: '#e6e9ed',
      nav: '#001f3f',
      accent: '#f1c40f',
      text: '#333',
      card: '#fff'
    },
    stealth: {
      bg: '#121212',
      nav: '#1a1a1a',
      accent: '#00ffcc', // Neon Green/Cyan for stealth feel
      text: '#fff',
      card: '#222'
    }
  };

  return (
    <ThemeContext.Provider value={{ theme: colors[theme], setTheme, themeName: theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
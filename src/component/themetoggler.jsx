import React, { useState } from 'react';
import '../styles/ThemeToggler.css'; 

export default function ThemeToggler() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`app ${theme}`}>
      <h2>Current Theme: {theme}</h2>
      <button className="toggle-btn" onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

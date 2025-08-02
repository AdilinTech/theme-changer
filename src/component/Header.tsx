// src/components/Header.tsx
import React from 'react';
import { useTheme } from '../ThemeContext';
import { themes } from '../theme';

const Header: React.FC = () => {
  const { state, dispatch } = useTheme();

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = themes.find((t) => t.id === e.target.value);
    if (selected) {
      dispatch({ type: 'SET_THEME', payload: selected });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '60px',
        backgroundColor: state.current.colors.card,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 1rem',
        zIndex: 1000,
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
    >
      <h1 style={{ fontSize: '1.2rem' }}>🎨 Multi-Theme Switcher</h1>

      <select
        value={state.current.id}
        onChange={handleThemeChange}
        style={{
          padding: '0.4rem 0.8rem',
          borderRadius: '4px',
          fontFamily: state.current.fontFamily,
        }}
      >
        {themes.map((theme) => (
          <option key={theme.id} value={theme.id}>
            {theme.name}
          </option>
        ))}
      </select>
    </header>
  );
};

export default Header;

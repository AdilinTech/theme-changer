
import React, { createContext, useReducer, useContext, useEffect } from 'react';
import { theme1, type Theme } from './theme';

type ThemeState = {
  current: Theme;
};

type ThemeAction = {
  type: 'SET_THEME';
  payload: Theme;
};

const ThemeContext = createContext<{
  state: ThemeState;
  dispatch: React.Dispatch<ThemeAction>;
}>({} as any);

const themeReducer = (state: ThemeState, action: ThemeAction): ThemeState => {
  switch (action.type) {
    case 'SET_THEME':
      return { current: action.payload };
    default:
      return state;
  }
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const storedTheme = localStorage.getItem('app-theme');
  const initialTheme = storedTheme ? JSON.parse(storedTheme) : theme1;

  const [state, dispatch] = useReducer(themeReducer, { current: initialTheme });

  useEffect(() => {
    localStorage.setItem('app-theme', JSON.stringify(state.current));
  }, [state.current]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

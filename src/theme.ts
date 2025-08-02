export interface Theme {
    id: string;
    name: string;
    colors: {
      background: string;
      text: string;
      button: string;
      card: string;
    };
    fontFamily: string;
    layout: 'simple' | 'sidebar' | 'grid';
  }
  
  export const theme1: Theme = {
    id: 'theme1',
    name: 'Minimalist Light',
    colors: {
      background: '#ffffff',
      text: '#222222',
      button: '#007bff',
      card: '#f9f9f9'
    },
    fontFamily: 'Arial, sans-serif',
    layout: 'simple'
  };
  
  export const theme2: Theme = {
    id: 'theme2',
    name: 'Dark Sidebar',
    colors: {
      background: '#1e1e1e',
      text: '#f5f5f5',
      button: '#ff4081',
      card: '#333333'
    },
    fontFamily: 'Georgia, serif',
    layout: 'sidebar'
  };
  
  export const theme3: Theme = {
    id: 'theme3',
    name: 'Colorful Cards',
    colors: {
      background: '#fff4e6',
      text: '#3e3e3e',
      button: '#ff9800',
      card: '#ffe0b2'
    },
    fontFamily: '"Pacifico", cursive',
    layout: 'grid'
  };
  
  export const themes = [theme1, theme2, theme3];
  
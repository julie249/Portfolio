import { createContext, useContext, useEffect, useState } from 'react';

export const THEMES = [
  { id: 'cyber', label: 'Cyber Neon', accentHex: '#8b5cf6', secondaryHex: '#22d3ee' },
  { id: 'dark', label: 'Clean Dark', accentHex: '#6366f1', secondaryHex: '#34d399' },
  { id: 'light', label: 'Light', accentHex: '#7c3aed', secondaryHex: '#0891b2' },
];

const ThemeContext = createContext({
  theme: 'cyber',
  setTheme: () => {},
  cycleTheme: () => {},
  themeConfig: THEMES[0],
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return THEMES.some((t) => t.id === saved) ? saved : 'cyber';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  const cycleTheme = () => {
    setTheme((prev) => {
      const idx = THEMES.findIndex((t) => t.id === prev);
      return THEMES[(idx + 1) % THEMES.length].id;
    });
  };

  const themeConfig = THEMES.find((t) => t.id === theme) || THEMES[0];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme, themeConfig }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

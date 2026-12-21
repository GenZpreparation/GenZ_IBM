import { createContext, useContext, useState, useEffect } from 'react';

const LIGHT = {
  navy: '#071936',
  navyMid: '#365477',
  brand: '#D94F0B',
  brandAccent: '#F97316',
  brandHover: '#B93E08',
  brandLt: '#FF7829',
  softOrange: '#FFB17D',
  bg: '#EFF8FE',
  navbar: '#FFFFFF',
  bgCard: '#FFFFFF',
  bgHover: '#F5FAFE',
  bgMuted: '#F5FAFE',
  border: '#D5E6F2',
  borderDark: '#B8D4E8',
  text: '#071936',
  textMid: '#365477',
  textMut: '#71849A',
  success: '#0F9F83',
  successBg: '#DDF7ED',
  purple: '#8B63C7',
  accent: '#8B63C7',
  isDark: false,
};

const DARK = {
  navy: '#F1F6FC',
  navyMid: '#B9C9DA',
  brand: '#FF7829',
  brandAccent: '#F97316',
  brandHover: '#FF934D',
  brandLt: '#FF934D',
  softOrange: '#FFB17D',
  bg: '#0B1424',
  navbar: '#142238',
  bgCard: '#142238',
  bgHover: '#1B2D43',
  bgMuted: '#1B2D43',
  border: '#29415A',
  borderDark: '#375473',
  text: '#F1F6FC',
  textMid: '#B9C9DA',
  textMut: '#8496AA',
  success: '#42C9A5',
  successBg: 'rgba(66, 201, 165, 0.14)',
  purple: '#B69AEF',
  accent: '#B69AEF',
  isDark: true,
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const C = isDark ? DARK : LIGHT;
  const toggle = () => setIsDark((d) => !d);

  useEffect(() => {
    document.body.style.background = C.bg;
    document.body.style.color = C.text;
  }, [C]);

  return (
    <ThemeContext.Provider value={{ isDark, toggle, C }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}

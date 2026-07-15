import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [themeColor, setThemeColor] = useState('#C3E6CD');

  // Derive a full palette from the single theme color
  const derivePalette = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const max = Math.max(r, g, b) / 255;
    const min = Math.min(r, g, b) / 255;
    const l = (max + min) / 2;
    let h = 0, s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r / 255) h = ((g - b) / 255 / d) % 6;
      else if (max === g / 255) h = (b - r) / 255 / d + 2;
      else h = (r - g) / 255 / d + 4;
      h = Math.round(h * 60);
      if (h < 0) h += 360;
    }
    s = Math.round(s * 100);
    const lightness = Math.round(l * 100);

    const useLightText = lightness < 35;

    return {
      primary: hex,
      accent: `hsl(${h}, ${Math.max(s - 15, 0)}%, ${Math.min(lightness + 10, 85)}%)`,
      accentWarm: `hsl(${(h + 30) % 360}, ${Math.max(s - 10, 0)}%, ${Math.min(lightness + 15, 80)}%)`,
      accentHot: `hsl(${(h + 10) % 360}, ${Math.max(s - 5, 0)}%, ${Math.min(lightness + 20, 75)}%)`,
      text: useLightText ? '#FFFFFF' : '#000000',
      textMuted: useLightText ? 'rgba(255,255,255,0.55)' : '#808080',
      surface: useLightText ? 'rgba(255,255,255,0.12)' : '#FFFFFF',
      border: useLightText ? 'rgba(255,255,255,0.3)' : '#000000',
    };
  };

  const palette = derivePalette(themeColor);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', palette.primary);
    root.style.setProperty('--theme-accent', palette.accent);
    root.style.setProperty('--theme-accent-warm', palette.accentWarm);
    root.style.setProperty('--theme-accent-hot', palette.accentHot);
    root.style.setProperty('--theme-text', palette.text);
    root.style.setProperty('--theme-text-muted', palette.textMuted);
    root.style.setProperty('--theme-surface', palette.surface);
    root.style.setProperty('--theme-border', palette.border);
  }, [palette]);

  return (
    <ThemeContext.Provider value={{ themeColor, setThemeColor, palette }}>
      {children}
    </ThemeContext.Provider>
  );
}

const useTheme = () => useContext(ThemeContext);

export { ThemeProvider, useTheme, ThemeContext };

import React, { createContext, useContext, useState, useLayoutEffect, useEffect } from 'react';
import { THEME_PALETTES, DEFAULT_PALETTE, DEFAULT_MODE } from '../data/themes';
import { resolveThemeMode } from './themeMode';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [palette, setPalette] = useState(() => {
    try {
      const saved = localStorage.getItem('hub_theme_palette');
      return Object.hasOwn(THEME_PALETTES, saved) ? saved : DEFAULT_PALETTE;
    } catch {
      return DEFAULT_PALETTE;
    }
  });

  const [modePreference, setMode] = useState(() => {
    try {
      const saved = localStorage.getItem('hub_theme_mode');
      return ['light', 'dark', 'system'].includes(saved) ? saved : DEFAULT_MODE;
    } catch {
      return DEFAULT_MODE;
    }
  });

  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const mode = resolveThemeMode(modePreference, systemDark);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setSystemDark(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  // Apply CSS variables dynamically whenever palette or mode changes
  useLayoutEffect(() => {
    const root = document.documentElement;
    const currentTokens = THEME_PALETTES[palette]?.tokens[mode] || THEME_PALETTES[DEFAULT_PALETTE].tokens[DEFAULT_MODE];

    // Set attributes for CSS selectors
    root.setAttribute('data-palette', palette);
    root.setAttribute('data-mode', mode);
    if (mode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }

    // Set individual CSS variables
    root.style.setProperty('--theme-bg', currentTokens.bg);
    root.style.setProperty('--theme-card', currentTokens.card);
    root.style.setProperty('--theme-surface', currentTokens.surface);
    root.style.setProperty('--theme-surface-hover', currentTokens.surfaceHover);
    root.style.setProperty('--theme-border', currentTokens.border);
    root.style.setProperty('--theme-border-dashed', currentTokens.borderDashed);
    root.style.setProperty('--theme-accent', currentTokens.accent);
    root.style.setProperty('--theme-accent-soft', currentTokens.accentSoft);
    root.style.setProperty('--theme-text-primary', currentTokens.textPrimary);
    root.style.setProperty('--theme-text-secondary', currentTokens.textSecondary);
    root.style.setProperty('--theme-text-muted', currentTokens.textMuted);
    root.style.setProperty('--theme-grid-line', currentTokens.gridLine);
    root.style.setProperty('--theme-aura-glow', currentTokens.auraGlow);

    try {
      localStorage.setItem('hub_theme_palette', palette);
      localStorage.setItem('hub_theme_mode', modePreference);
    } catch (e) {
      // Ignore storage errors in private browsing
    }
  }, [palette, mode, modePreference]);

  const toggleMode = () => {
    setMode(mode === 'dark' ? 'light' : 'dark');
  };

  const selectPalette = (newPalette) => {
    if (Object.hasOwn(THEME_PALETTES, newPalette)) {
      setPalette(newPalette);
    }
  };

  const currentTheme = THEME_PALETTES[palette];

  return (
    <ThemeContext.Provider
      value={{
        palette,
        mode,
        modePreference,
        currentTheme,
        setPalette: selectPalette,
        setMode,
        toggleMode,
        allPalettes: THEME_PALETTES
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

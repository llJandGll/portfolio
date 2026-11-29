import { useCallback, useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

const THEME_STORAGE_KEY = 'portfolio-jz-theme';
const DARK_THEME_COLOR = '#09090B';
const LIGHT_THEME_COLOR = '#FAFAFA';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'dark';
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }

  return 'dark';
}

function applyThemeToDocument(theme: Theme, suppressTransitions: boolean) {
  const root = document.documentElement;

  if (suppressTransitions) {
    root.setAttribute('data-theme-switching', 'true');
  }

  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute(
      'content',
      theme === 'dark' ? DARK_THEME_COLOR : LIGHT_THEME_COLOR
    );
  }

  if (suppressTransitions) {
    // Force reflow so the new theme colors apply immediately without transition lag.
    void root.offsetHeight;
    window.requestAnimationFrame(() => {
      root.removeAttribute('data-theme-switching');
    });
  }
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme, false);
  }, [theme]);

  const setTheme = useCallback((nextTheme: Theme) => {
    applyThemeToDocument(nextTheme, true);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage persistence errors.
    }
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [setTheme, theme]);

  return {
    theme,
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  };
}

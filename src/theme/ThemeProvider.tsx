import { ReactNode, createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { darkTheme, lightTheme } from './colors';
import { ColorSchemePreference, Theme, ThemeName } from './types';

export type ThemeContextValue = {
  theme: Theme;
  colorScheme: ThemeName;
  preference: ColorSchemePreference;
  setPreference: (preference: ColorSchemePreference) => void;
  toggleScheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const osScheme = useColorScheme();
  const [preference, setPreference] = useState<ColorSchemePreference>('system');

  const resolveScheme = useCallback((): ThemeName => {
    if (preference !== 'system') {
      return preference;
    }

    return osScheme === 'dark' ? 'dark' : 'light';
  }, [osScheme, preference]);

  const colorScheme = resolveScheme();

  const theme = useMemo<Theme>(() => (colorScheme === 'dark' ? darkTheme : lightTheme), [colorScheme]);

  const toggleScheme = useCallback(() => {
    setPreference((prev) => {
      const nextScheme = (prev === 'system' ? colorScheme : prev) === 'dark' ? 'light' : 'dark';
      return nextScheme;
    });
  }, [colorScheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      colorScheme,
      preference,
      setPreference,
      toggleScheme,
    }),
    [theme, colorScheme, preference, toggleScheme, setPreference],
  );

  return (
    <ThemeContext.Provider value={value}>
      <StatusBar style={theme.statusBarStyle} />
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useThemeContext must be used inside a ThemeProvider');
  }

  return context;
}

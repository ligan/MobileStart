export type ThemeName = 'light' | 'dark';

export type ThemeColors = {
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  border: string;
  error: string;
};

export type Theme = {
  name: ThemeName;
  colors: ThemeColors;
  statusBarStyle: 'light' | 'dark';
};

export type ColorSchemePreference = ThemeName | 'system';

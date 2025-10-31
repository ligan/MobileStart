import { Theme } from './types';

const palette = {
  blue: '#2563eb',
  slate900: '#0f172a',
  slate800: '#1e293b',
  slate700: '#334155',
  slate100: '#f1f5f9',
  slate50: '#f8fafc',
  white: '#ffffff',
  gray300: '#d0d7de',
  gray500: '#64748b',
  gray1000: '#121826',
  red500: '#dc2626',
};

export const lightTheme: Theme = {
  name: 'light',
  colors: {
    background: palette.slate50,
    surface: palette.white,
    textPrimary: palette.slate900,
    textSecondary: palette.gray500,
    accent: palette.blue,
    border: palette.gray300,
    error: palette.red500,
  },
  statusBarStyle: 'dark',
};

export const darkTheme: Theme = {
  name: 'dark',
  colors: {
    background: palette.gray1000,
    surface: palette.slate800,
    textPrimary: palette.white,
    textSecondary: palette.gray300,
    accent: palette.blue,
    border: palette.slate700,
    error: palette.red500,
  },
  statusBarStyle: 'light',
};

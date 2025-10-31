import { useThemeContext } from './ThemeProvider';

export function useTheme() {
  const context = useThemeContext();

  return {
    theme: context.theme,
    colors: context.theme.colors,
    colorScheme: context.colorScheme,
    preference: context.preference,
    setPreference: context.setPreference,
    toggleScheme: context.toggleScheme,
  };
}

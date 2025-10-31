import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ErrorBoundary, initializeErrorHandling } from '@/error';
import { ThemeProvider } from '@/theme';
import { HomeScreen } from '@/screens/HomeScreen';

export default function App() {
  useEffect(() => {
    const teardown = initializeErrorHandling();

    return () => {
      if (typeof teardown === 'function') {
        teardown();
      }
    };
  }, []);

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ErrorBoundary>
          <HomeScreen />
        </ErrorBoundary>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

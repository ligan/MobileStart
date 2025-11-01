import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ErrorBoundary, initializeErrorHandling } from '@/error';
import { ThemeProvider } from '@/theme';
import { AppNavigator } from '@/navigation';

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
          <AppNavigator />
        </ErrorBoundary>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

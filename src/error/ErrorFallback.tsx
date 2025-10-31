import { DevSettings, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';

type ErrorFallbackProps = {
  error?: Error;
  onRetry: () => void;
};

export function ErrorFallback({ error, onRetry }: ErrorFallbackProps) {
  const { colors } = useTheme();

  const handleReload = () => {
    if (Platform.OS !== 'web' && DevSettings.reload) {
      DevSettings.reload();
    } else {
      onRetry();
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Something went wrong</Text>
        <Text style={[styles.message, { color: colors.textSecondary }]}>
          The app hit an unexpected error. You can try reloading or report what happened.
        </Text>
        {error?.message ? <Text style={[styles.error, { color: colors.error }]}>{error.message}</Text> : null}

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            onPress={onRetry}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: colors.accent, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Text style={[styles.buttonLabel, { color: '#fff' }]}>Try again</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={handleReload}
            style={({ pressed }) => [
              styles.outlineButton,
              { borderColor: colors.accent, opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Text style={[styles.outlineLabel, { color: colors.accent }]}>Reload app</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 16,
    borderWidth: 1,
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  message: {
    fontSize: 16,
    lineHeight: 22,
  },
  error: {
    fontSize: 14,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  outlineButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  outlineLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});

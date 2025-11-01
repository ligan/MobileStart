import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';

export function SettingsScreen() {
  const { colors, preference } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Settings</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          This is a placeholder screen to help you wire up bottom tab navigation. Replace it with your own settings or
          profile flows.
        </Text>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Theme preference</Text>
          <Text style={[styles.sectionValue, { color: colors.textSecondary }]}>{preference}</Text>
        </View>

        <Text style={[styles.footnote, { color: colors.textSecondary }]}>
          Need more tabs? Add them in `src/navigation/AppNavigator.tsx`.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    margin: 24,
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
    gap: 18,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
  },
  section: {
    gap: 6,
  },
  sectionTitle: {
    fontSize: 14,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  sectionValue: {
    fontSize: 16,
  },
  footnote: {
    fontSize: 14,
  },
});

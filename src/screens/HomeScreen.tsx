import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';

import { useTheme } from '@/theme';
import type { MainTabParamList } from '@/navigation';

export function HomeScreen() {
  const { colors, colorScheme, preference, setPreference, toggleScheme } = useTheme();
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();

  const nextSchemeLabel = colorScheme === 'dark' ? 'light' : 'dark';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.tag, { color: colors.accent }]}>Welcome</Text>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Expo React Native Starter</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          This template includes ready-to-go debugging, testing, error handling, and theming scaffolding.
        </Text>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Active theme</Text>
          <Text style={[styles.sectionValue, { color: colors.textSecondary }]}>
            {colorScheme} (preference: {preference})
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            onPress={toggleScheme}
            style={({ pressed }) => [
              styles.primaryButton,
              { backgroundColor: colors.accent, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Text style={styles.primaryLabel}>Switch to {nextSchemeLabel} mode</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => setPreference('system')}
            style={({ pressed }) => [
              styles.secondaryButton,
              { borderColor: colors.accent, opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Text style={[styles.secondaryLabel, { color: colors.accent }]}>Follow system</Text>
          </Pressable>
        </View>

        <View style={styles.noteContainer}>
          <Text style={[styles.note, { color: colors.textSecondary }]}>
            Edit <Text style={styles.code}>src/screens/HomeScreen.tsx</Text> to start building your app.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('Settings')}
            style={({ pressed }) => [
              styles.linkButton,
              { opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Text style={[styles.linkLabel, { color: colors.accent }]}>Go to settings</Text>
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
    maxWidth: 480,
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 28,
    paddingHorizontal: 24,
    gap: 18,
  },
  tag: {
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '600',
    fontSize: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  section: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontWeight: '600',
  },
  sectionValue: {
    fontSize: 16,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  primaryButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryLabel: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  secondaryLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  noteContainer: {
    marginTop: 6,
  },
  note: {
    fontSize: 14,
  },
  code: {
    fontFamily: 'Courier',
  },
  linkButton: {
    marginTop: 12,
  },
  linkLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
});

import { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Screen } from '@/components/core/Screen';
import { Card } from '@/components/core/Card';
import { Section } from '@/components/core/Section';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(false);

  return (
    <Screen scrollable padding="lg">
      <Section gap="lg">
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Customize your experience</Text>
        </View>

        <Card variant="elevated" padding="lg">
          <Section gap="lg">
            <Section gap="md">
              <Text style={styles.sectionTitle}>Display</Text>

              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Dark Mode</Text>
                <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                  trackColor={{ false: '#767577', true: colors.primary }}
                  thumbColor={colors.textPrimary}
                />
              </View>

              <Card variant="flat" padding="md">
                <Section gap="sm">
                  <Text style={styles.themeLabel}>Current Theme</Text>
                  <Text style={styles.themeName}>GeekRemix Dark</Text>
                </Section>
              </Card>
            </Section>

            <Section gap="md">
              <Text style={styles.sectionTitle}>App Preferences</Text>

              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Notifications</Text>
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  trackColor={{ false: '#767577', true: colors.primary }}
                  thumbColor={colors.textPrimary}
                />
              </View>

              <Card variant="flat" padding="md">
                <Section gap="sm">
                  <Text style={styles.label}>Starter Mode</Text>
                  <Text style={styles.value}>Mobile App</Text>
                </Section>
              </Card>
            </Section>

            <Section gap="md">
              <Text style={styles.sectionTitle}>About</Text>

              <Card variant="flat" padding="md">
                <Section gap="sm">
                  <View style={styles.aboutRow}>
                    <Text style={styles.aboutLabel}>Version</Text>
                    <Text style={styles.aboutValue}>0.1.0</Text>
                  </View>
                  <View style={styles.aboutRow}>
                    <Text style={styles.aboutLabel}>Build</Text>
                    <Text style={styles.aboutValue}>Phase 1</Text>
                  </View>
                  <View style={styles.aboutRow}>
                    <Text style={styles.aboutLabel}>License</Text>
                    <Text style={styles.aboutValue}>MIT</Text>
                  </View>
                </Section>
              </Card>
            </Section>
          </Section>
        </Card>

        <Card variant="flat" padding="md">
          <Section gap="sm">
            <Text style={styles.infoLabel}>✓ Local Settings</Text>
            <Text style={styles.infoText}>
              Settings are stored locally. No backend required. No data sent anywhere.
            </Text>
          </Section>
        </Card>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.md
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.sm
  },
  subtitle: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600'
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary
  },
  value: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '500',
    marginLeft: spacing.md
  },
  themeLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary
  },
  themeName: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600'
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm
  },
  aboutLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary
  },
  aboutValue: {
    fontSize: 12,
    color: colors.textPrimary,
    fontWeight: '600'
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accent
  },
  infoText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16
  }
});

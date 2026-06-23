
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Screen } from '@/components/core/Screen';
import { Card } from '@/components/core/Card';
import { Section } from '@/components/core/Section';

export default function BlueprintScreen() {
  const manifest = {
    appName: 'My App',
    appType: 'mobile',
    starterMode: 'mobile-app',
    theme: 'geekremi-dark',
    screens: [],
    features: {
      forms: true,
      gallery: false,
      payments: false,
      auth: false,
      database: false,
      ai: false,
      analytics: false,
      notifications: false,
      fileUpload: false,
      messaging: false,
      exportGenerator: false
    }
  };

  return (
    <Screen scrollable padding="lg">
      <Section gap="lg">
        <View style={styles.header}>
          <Text style={styles.title}>Blueprint</Text>
          <Text style={styles.subtitle}>View your manifest</Text>
        </View>

        <Card variant="elevated" padding="lg">
          <Section gap="sm">
            <Text style={styles.label}>Manifest Summary</Text>
            <Card variant="flat" padding="md">
              <ScrollView nestedScrollEnabled>
                <Text style={styles.jsonText}>
                  {JSON.stringify(manifest, null, 2)}
                </Text>
              </ScrollView>
            </Card>
          </Section>
        </Card>

        <Card variant="flat" padding="md">
          <Section gap="sm">
            <Text style={styles.infoLabel}>📋 This is your app's blueprint</Text>
            <Text style={styles.infoText}>
              Every screen, block, and feature is defined in this manifest. Edit in
              Builder, view here as JSON.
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
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm
  },
  jsonText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontFamily: 'Courier New',
    lineHeight: 14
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

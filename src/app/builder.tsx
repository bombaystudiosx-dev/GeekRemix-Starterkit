import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Screen } from '@/components/core/Screen';
import { Card } from '@/components/core/Card';
import { Section } from '@/components/core/Section';
import { Input } from '@/components/core/Input';
import { Button } from '@/components/core/Button';

export default function BuilderScreen() {
  const [appName, setAppName] = useState('My App');
  const [appType, setAppType] = useState('mobile');

  return (
    <Screen scrollable padding="lg">
      <Section gap="xl">
        <View style={styles.header}>
          <Text style={styles.title}>App Builder</Text>
          <Text style={styles.subtitle}>Create your manifest</Text>
        </View>

        <Card variant="elevated" padding="lg">
          <Section gap="lg">
            <Section gap="sm">
              <Text style={styles.label}>App Name</Text>
              <Input
                value={appName}
                onChangeText={setAppName}
                placeholder="Enter app name"
              />
            </Section>

            <Section gap="sm">
              <Text style={styles.label}>App Type</Text>
              <Input
                value={appType}
                onChangeText={setAppType}
                placeholder="mobile, web, dashboard, etc."
              />
            </Section>

            <Section gap="sm">
              <Text style={styles.label}>Preview</Text>
              <Card variant="flat" padding="md">
                <Section gap="sm">
                  <Text style={styles.previewLabel}>App Name:</Text>
                  <Text style={styles.previewValue}>{appName}</Text>
                  <Text style={styles.previewLabel}>App Type:</Text>
                  <Text style={styles.previewValue}>{appType}</Text>
                </Section>
              </Card>
            </Section>

            <Button variant="primary" size="lg" onPress={() => {}}>
              Save Manifest
            </Button>
          </Section>
        </Card>

        <Card variant="flat" padding="md">
          <Section gap="sm">
            <Text style={styles.infoTitle}>💡 Builder Tip</Text>
            <Text style={styles.infoText}>
              The builder is manifest-driven. Each change updates your app structure
              in real time.
            </Text>
          </Section>
        </Card>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.lg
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
    color: colors.textPrimary
  },
  previewLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500'
  },
  previewValue: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
    marginLeft: spacing.md
  },
  infoTitle: {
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

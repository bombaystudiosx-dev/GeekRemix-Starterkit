
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Screen } from '@/components/core/Screen';
import { Card } from '@/components/core/Card';
import { Section } from '@/components/core/Section';
import { Button } from '@/components/core/Button';

export default function ExportScreen() {
  return (
    <Screen scrollable padding="lg">
      <Section gap="lg">
        <View style={styles.header}>
          <Text style={styles.title}>Export</Text>
          <Text style={styles.subtitle}>Generate production code</Text>
        </View>

        <Card variant="elevated" padding="lg">
          <Section gap="lg">
            <View style={styles.comingSoon}>
              <Text style={styles.emoji}>📦</Text>
              <Text style={styles.label}>Export Generator</Text>
              <Text style={styles.desc}>
                Coming soon. This will generate production-ready code from your
                manifest.
              </Text>
            </View>

            <Button
              variant="primary"
              size="lg"
              disabled
              onPress={() => {}}
            >
              Export (Not Connected Yet)
            </Button>
          </Section>
        </Card>

        <Card variant="flat" padding="md">
          <Section gap="sm">
            <Text style={styles.infoLabel}>🔮 Future Module</Text>
            <Text style={styles.infoText}>
              The export generator is a future layer. It will take your manifest
              and generate:
            </Text>
            <Text style={styles.listItem}>• iOS app (.ipa)</Text>
            <Text style={styles.listItem}>• Android app (.apk)</Text>
            <Text style={styles.listItem}>• Web bundle (static or SSR)</Text>
            <Text style={styles.listItem}>• Source code (TypeScript)</Text>
          </Section>
        </Card>

        <Card variant="flat" padding="md">
          <Section gap="sm">
            <Text style={styles.noteLabel}>💡 What This Won't Do</Text>
            <Text style={styles.noteText}>
              This is not a code generator that creates your entire business logic.
              It generates the UI shell, routing, and component structure. You still
              write the backend and business logic.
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
  comingSoon: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.md
  },
  emoji: {
    fontSize: 48
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary
  },
  desc: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accent
  },
  infoText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16,
    marginBottom: spacing.sm
  },
  listItem: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: spacing.md,
    lineHeight: 16
  },
  noteLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.warning
  },
  noteText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16
  }
});

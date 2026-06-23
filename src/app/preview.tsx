
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Screen } from '@/components/core/Screen';
import { Card } from '@/components/core/Card';
import { Section } from '@/components/core/Section';

export default function PreviewScreen() {
  return (
    <Screen scrollable padding="lg">
      <Section gap="lg">
        <View style={styles.header}>
          <Text style={styles.title}>Preview</Text>
          <Text style={styles.subtitle}>Live app preview</Text>
        </View>

        <Card variant="elevated" padding="lg">
          <Section gap="md">
            <View style={styles.phoneFrame}>
              <Text style={styles.placeholder}>Phone Frame Preview</Text>
              <Text style={styles.placeholderSmall}>
                Selected screens will render here
              </Text>
            </View>
          </Section>
        </Card>

        <Card variant="flat" padding="md">
          <Section gap="sm">
            <Text style={styles.infoLabel}>Preview Mode</Text>
            <Text style={styles.infoText}>
              This is a viewport for your rendered app. Visit Builder to configure
              screens and blocks.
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
  phoneFrame: {
    aspectRatio: 9 / 16,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg
  },
  placeholder: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: '600',
    marginBottom: spacing.sm
  },
  placeholderSmall: {
    fontSize: 12,
    color: colors.textMuted
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary
  },
  infoText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16
  }
});

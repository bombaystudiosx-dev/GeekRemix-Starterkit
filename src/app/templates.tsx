
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Screen } from '@/components/core/Screen';
import { Card } from '@/components/core/Card';
import { Section } from '@/components/core/Section';

const PRESETS = [
  { id: 'creator-booking', name: 'Creator Booking', desc: 'Schedule management for creators' },
  { id: 'product-catalog', name: 'Product Catalog', desc: 'Ecommerce showcase' },
  { id: 'fitness-tracker', name: 'Fitness Tracker', desc: 'Workout logging app' },
  { id: 'lead-capture', name: 'Lead Capture', desc: 'Landing page + form' },
  { id: 'portfolio', name: 'Portfolio', desc: 'Showcase your work' },
  { id: 'course-app', name: 'Course App', desc: 'Educational content' },
  { id: 'client-portal', name: 'Client Portal', desc: 'Client-facing dashboard' },
  { id: 'saas-dashboard', name: 'SaaS Dashboard', desc: 'Analytics & admin' },
  { id: 'ai-workflow-tool', name: 'AI Workflow Tool', desc: 'AI-powered frontend' },
  { id: 'local-service', name: 'Local Service', desc: 'Service business site' },
  { id: 'event-landing', name: 'Event Landing', desc: 'Ticketing + registration' },
  { id: 'restaurant-menu', name: 'Restaurant Menu', desc: 'Food + ordering' }
];

export default function TemplatesScreen() {
  return (
    <Screen scrollable padding="lg">
      <Section gap="lg">
        <View style={styles.header}>
          <Text style={styles.title}>Templates</Text>
          <Text style={styles.subtitle}>Browse app presets ({PRESETS.length})</Text>
        </View>

        <Section gap="md">
          {PRESETS.map((preset) => (
            <Card key={preset.id} variant="flat" padding="md">
              <Section gap="sm">
                <Text style={styles.presetName}>{preset.name}</Text>
                <Text style={styles.presetDesc}>{preset.desc}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Preview only</Text>
                </View>
              </Section>
            </Card>
          ))}
        </Section>

        <Card variant="flat" padding="md">
          <Section gap="sm">
            <Text style={styles.infoLabel}>✓ Ready to Use</Text>
            <Text style={styles.infoText}>
              Each template includes recommended screens, blocks, and feature flags.
              Click to load as your starter manifest.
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
  presetName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary
  },
  presetDesc: {
    fontSize: 12,
    color: colors.textSecondary
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    borderColor: colors.border,
    borderWidth: 1
  },
  badgeText: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '500'
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary
  },
  infoText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16
  }
});

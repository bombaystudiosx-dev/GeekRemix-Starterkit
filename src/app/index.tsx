import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { colors, spacing } from '@/theme/tokens';
import { Screen } from '@/components/core/Screen';
import { Card } from '@/components/core/Card';
import { Section } from '@/components/core/Section';
import { Button } from '@/components/core/Button';

export default function LaunchpadScreen() {
  return (
    <Screen scrollable padding="lg">
      <Section gap="xl">
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>GeekRemix-Starterkit</Text>
          <Text style={styles.subtitle}>Build anything. Start clean.</Text>
        </View>

        {/* System Status */}
        <Card variant="elevated" padding="md">
          <Section gap="sm">
            <Text style={styles.cardTitle}>System Status</Text>
            <StatusRow label="Foundation" status="ready" />
            <StatusRow label="Components" status="ready" />
            <StatusRow label="Routes" status="ready" />
            <StatusRow label="Theme System" status="ready" />
          </Section>
        </Card>

        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          <StatCard label="Starter Modes" value="12" />
          <StatCard label="Presets" value="15" />
          <StatCard label="Blocks" value="30+" />
          <StatCard label="Themes" value="15" />
        </View>

        {/* Quick Links */}
        <Section gap="md">
          <Text style={styles.sectionTitle}>Get Started</Text>

          <Link href="/builder" asChild>
            <Pressable>
              <Card variant="flat" padding="md">
                <View style={styles.linkContent}>
                  <Text style={styles.linkTitle}>Builder</Text>
                  <Text style={styles.linkDesc}>
                    Configure your app manifest
                  </Text>
                </View>
              </Card>
            </Pressable>
          </Link>

          <Link href="/templates" asChild>
            <Pressable>
              <Card variant="flat" padding="md">
                <View style={styles.linkContent}>
                  <Text style={styles.linkTitle}>Templates</Text>
                  <Text style={styles.linkDesc}>
                    Browse app presets & starter modes
                  </Text>
                </View>
              </Card>
            </Pressable>
          </Link>

          <Link href="/dashboard" asChild>
            <Pressable>
              <Card variant="flat" padding="md">
                <View style={styles.linkContent}>
                  <Text style={styles.linkTitle}>Dashboard</Text>
                  <Text style={styles.linkDesc}>
                    Overview & workstation
                  </Text>
                </View>
              </Card>
            </Pressable>
          </Link>
        </Section>

        {/* Premium Products */}
        <Section gap="md">
          <Text style={styles.sectionTitle}>Premium Products</Text>

          <Link href="/(mv1)" asChild>
            <Pressable>
              <Card variant="elevated" padding="md">
                <View style={styles.linkContent}>
                  <Text style={[styles.linkTitle, { color: colors.primary }]}>
                    Metallic V1 Builder
                  </Text>
                  <Text style={styles.linkDesc}>
                    Premium app-builder skin powered by GeekRemix
                  </Text>
                </View>
              </Card>
            </Pressable>
          </Link>
        </Section>

        {/* Feature Preview */}
        <Section gap="md">
          <Text style={styles.sectionTitle}>Core Features</Text>

          <Card variant="flat" padding="md">
            <Section gap="sm">
              <Text style={styles.featureTitle}>✓ TypeScript Foundation</Text>
              <Text style={styles.featureDesc}>
                Fully typed, strict mode enabled, zero runtime surprises.
              </Text>
            </Section>
          </Card>

          <Card variant="flat" padding="md">
            <Section gap="sm">
              <Text style={styles.featureTitle}>✓ Manifest-Driven</Text>
              <Text style={styles.featureDesc}>
                Build apps as JSON. Screens, blocks, features all driven by manifest.
              </Text>
            </Section>
          </Card>

          <Card variant="flat" padding="md">
            <Section gap="sm">
              <Text style={styles.featureTitle}>✓ Theme System</Text>
              <Text style={styles.featureDesc}>
                15 premium themes. Light, dark, neon, minimal. All theme-driven.
              </Text>
            </Section>
          </Card>

          <Card variant="flat" padding="md">
            <Section gap="sm">
              <Text style={styles.featureTitle}>✓ No Backend Lock-In</Text>
              <Text style={styles.featureDesc}>
                Optional modules only. Auth, payments, AI, exports—all future layers.
              </Text>
            </Section>
          </Card>
        </Section>

        {/* Next Steps */}
        <Section gap="md">
          <Text style={styles.sectionTitle}>Next Steps</Text>
          <Text style={styles.description}>
            1. Check the Templates to see starter modes{'\n'}
            2. Visit Builder to create your first manifest{'\n'}
            3. Check Settings to customize the theme{'\n'}
            4. Read START_HERE.md in docs for the full guide
          </Text>
        </Section>

        <Link href="/settings" asChild>
          <Pressable>
            <Button variant="primary" size="lg">
              Go to Settings
            </Button>
          </Pressable>
        </Link>
      </Section>
    </Screen>
  );
}

function StatusRow({ label, status }: { label: string; status: string }) {
  return (
    <View style={styles.statusRow}>
      <Text style={styles.statusLabel}>{label}</Text>
      <View
        style={[
          styles.statusBadge,
          status === 'ready' && styles.statusReady
        ]}
      >
        <Text style={styles.statusText}>{status}</Text>
      </View>
    </View>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card variant="flat" padding="md">
      <View style={styles.statContent}>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: spacing.xl,
    marginBottom: spacing.lg
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.sm
  },
  subtitle: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: spacing.md
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary
  },
  statsGrid: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    justifyContent: 'space-between'
  },
  statContent: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm
  },
  statusLabel: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '500'
  },
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1
  },
  statusReady: {
    backgroundColor: 'transparent',
    borderColor: colors.primary
  },
  statusText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600'
  },
  linkContent: {
    gap: spacing.sm
  },
  linkTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary
  },
  linkDesc: {
    fontSize: 13,
    color: colors.textSecondary
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary
  },
  featureDesc: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18
  },
  description: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20
  }
});

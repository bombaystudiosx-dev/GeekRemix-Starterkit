
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Screen } from '@/components/core/Screen';
import { Card } from '@/components/core/Card';
import { Section } from '@/components/core/Section';

export default function DashboardScreen() {
  return (
    <Screen scrollable padding="lg">
      <Section gap="lg">
        <View style={styles.header}>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.subtitle}>Workstation overview</Text>
        </View>

        <Card variant="elevated" padding="lg">
          <Section gap="lg">
            <Section gap="sm">
              <Text style={styles.label}>System Status</Text>
              <View style={styles.statusGrid}>
                <StatusCard label="Foundation" status="ready" />
                <StatusCard label="Routes" status="ready" />
                <StatusCard label="Components" status="ready" />
                <StatusCard label="Theme System" status="ready" />
              </View>
            </Section>

            <Section gap="sm">
              <Text style={styles.label}>Quick Stats</Text>
              <View style={styles.statsGrid}>
                <StatItem label="Starter Modes" value="12" />
                <StatItem label="Presets" value="15" />
                <StatItem label="Blocks" value="30+" />
                <StatItem label="Themes" value="15" />
              </View>
            </Section>

            <Section gap="sm">
              <Text style={styles.label}>Active Blueprint</Text>
              <Card variant="flat" padding="md">
                <Text style={styles.blueprintName}>My App</Text>
                <Text style={styles.blueprintType}>mobile app</Text>
              </Card>
            </Section>
          </Section>
        </Card>

        <Card variant="flat" padding="md">
          <Section gap="sm">
            <Text style={styles.infoLabel}>📊 Dashboard Info</Text>
            <Text style={styles.infoText}>
              This is your workstation. Build and manage your app manifests here.
            </Text>
          </Section>
        </Card>
      </Section>
    </Screen>
  );
}

function StatusCard({ label, status }: { label: string; status: string }) {
  return (
    <Card variant="flat" padding="md">
      <Section gap="sm">
        <Text style={styles.cardLabel}>{label}</Text>
        <View style={[styles.badge, styles.badgeReady]}>
          <Text style={styles.badgeText}>{status}</Text>
        </View>
      </Section>
    </Card>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <Card variant="flat" padding="md">
      <Section gap="xs">
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </Section>
    </Card>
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
    color: colors.textPrimary
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    justifyContent: 'space-between'
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    justifyContent: 'space-between'
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    borderWidth: 1
  },
  badgeReady: {
    borderColor: colors.primary,
    backgroundColor: 'transparent'
  },
  badgeText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '600'
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary
  },
  statLabel: {
    fontSize: 11,
    color: colors.textSecondary
  },
  blueprintName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm
  },
  blueprintType: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '500'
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

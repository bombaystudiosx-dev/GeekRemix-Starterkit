
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { mv1Skin } from '../../theme/skins/mv1';
import { MV1Shell, MV1Card, MV1Button, MV1StatusGrid } from '../../components/mv1';

export default function MV1Dashboard() {
  const statusPills = [
    { label: 'GeekRemix Foundation', status: 'online' as const },
    { label: 'Manifest Engine', status: 'active' as const },
    { label: 'Preview Layer', status: 'active' as const },
    { label: 'Export Layer', status: 'future' as const },
    { label: 'Backend', status: 'future' as const },
    { label: 'AI', status: 'future' as const },
  ];

  return (
    <MV1Shell>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Metallic V1 Builder</Text>
          <Text style={styles.subtitle}>
            Mobile app generation chassis — generate, preview, and export app systems.
          </Text>
        </View>

        {/* Status Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>System Status</Text>
          <MV1StatusGrid pills={statusPills} columns={2} />
        </View>

        {/* Main Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Start</Text>
          <View style={styles.cardGrid}>
            <Link href="/(mv1)/builder" asChild>
              <View style={styles.cardWrapper}>
                <MV1Card interactive onPress={() => {}}>
                  <Text style={styles.cardTitle}>Start Builder</Text>
                  <Text style={styles.cardDesc}>Create and configure your app</Text>
                  <MV1Button title="Open" variant="primary" size="sm" />
                </MV1Card>
              </View>
            </Link>

            <Link href="/(mv1)/templates" asChild>
              <View style={styles.cardWrapper}>
                <MV1Card interactive onPress={() => {}}>
                  <Text style={styles.cardTitle}>Template Library</Text>
                  <Text style={styles.cardDesc}>Browse starter templates</Text>
                  <MV1Button title="Browse" variant="primary" size="sm" />
                </MV1Card>
              </View>
            </Link>

            <Link href="/(mv1)/preview" asChild>
              <View style={styles.cardWrapper}>
                <MV1Card interactive onPress={() => {}}>
                  <Text style={styles.cardTitle}>Preview System</Text>
                  <Text style={styles.cardDesc}>See your app live</Text>
                  <MV1Button title="Preview" variant="primary" size="sm" />
                </MV1Card>
              </View>
            </Link>

            <Link href="/(mv1)/blueprint" asChild>
              <View style={styles.cardWrapper}>
                <MV1Card interactive onPress={() => {}}>
                  <Text style={styles.cardTitle}>Blueprint Engine</Text>
                  <Text style={styles.cardDesc}>View app structure</Text>
                  <MV1Button title="View" variant="primary" size="sm" />
                </MV1Card>
              </View>
            </Link>

            <Link href="/(mv1)/export" asChild>
              <View style={styles.cardWrapper}>
                <MV1Card interactive onPress={() => {}}>
                  <Text style={styles.cardTitle}>Export Layer</Text>
                  <Text style={styles.cardDesc}>Coming next</Text>
                  <MV1Button title="Learn" variant="secondary" size="sm" />
                </MV1Card>
              </View>
            </Link>
          </View>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </MV1Shell>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: mv1Skin.spacing.lg,
  },
  header: {
    marginBottom: mv1Skin.spacing['2xl'],
    gap: mv1Skin.spacing.sm,
  },
  title: {
    fontSize: mv1Skin.typography.fontSize2xl,
    color: mv1Skin.text.primary,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: mv1Skin.typography.fontSizeBase,
    color: mv1Skin.text.secondary,
    lineHeight: mv1Skin.typography.lineHeightNormal,
  },
  section: {
    marginBottom: mv1Skin.spacing['2xl'],
    gap: mv1Skin.spacing.md,
  },
  sectionTitle: {
    fontSize: mv1Skin.typography.fontSizeLg,
    color: mv1Skin.text.primary,
    fontWeight: '600',
  },
  cardGrid: {
    gap: mv1Skin.spacing.md,
  },
  cardWrapper: {
    marginBottom: mv1Skin.spacing.sm,
  },
  cardTitle: {
    fontSize: mv1Skin.typography.fontSizeBase,
    color: mv1Skin.text.primary,
    fontWeight: '600',
    marginBottom: mv1Skin.spacing.xs,
  },
  cardDesc: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.secondary,
    marginBottom: mv1Skin.spacing.md,
  },
  spacer: {
    height: mv1Skin.spacing['2xl'],
  },
});

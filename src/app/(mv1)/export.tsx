
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useBuilder } from '../../lib/builder/BuilderContext';
import { mv1Skin } from '../../theme/skins/mv1';
import { MV1Shell, MV1Card, MV1Button, MV1StatusGrid } from '../../components/mv1';

export default function MV1Export() {
  const { manifest, isValid } = useBuilder();

  return (
    <MV1Shell>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.title}>Export Layer</Text>
          <Text style={styles.subtitle}>
            Generate a complete Expo project from your manifest
          </Text>
        </View>

        {/* Status */}
        <View style={styles.section}>
          <MV1StatusGrid
            pills={[
              { label: 'Export Generator', status: 'future' },
              { label: 'Manifest Ready', status: isValid ? 'active' : 'offline' },
              {
                label: 'Export Ready',
                status: isValid ? 'future' : 'locked',
              },
            ]}
            columns={2}
          />
        </View>

        {/* Honest Message */}
        <View style={styles.section}>
          <MV1Card elevated>
            <Text style={styles.cardTitle}>Export Not Connected Yet</Text>
            <Text style={styles.cardText}>
              The next phase will generate a real Expo project folder from your
              app manifest. This includes:
            </Text>

            <View style={styles.featureList}>
              <Text style={styles.feature}>• Complete Expo project structure</Text>
              <Text style={styles.feature}>• Auto-generated screens and components</Text>
              <Text style={styles.feature}>• Navigation wired up and working</Text>
              <Text style={styles.feature}>• Custom theme applied</Text>
              <Text style={styles.feature}>• Ready to run on iOS, Android, and web</Text>
              <Text style={styles.feature}>• Clean, readable source code</Text>
            </View>
          </MV1Card>
        </View>

        {/* What's Inside */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Manifest</Text>
          <MV1Card>
            <View style={styles.manifestGrid}>
              <View style={styles.manifestItem}>
                <Text style={styles.manifestLabel}>App Name</Text>
                <Text style={styles.manifestValue}>{manifest.appName}</Text>
              </View>
              <View style={styles.manifestItem}>
                <Text style={styles.manifestLabel}>App Type</Text>
                <Text style={styles.manifestValue}>{manifest.appType}</Text>
              </View>
              <View style={styles.manifestItem}>
                <Text style={styles.manifestLabel}>Mode</Text>
                <Text style={styles.manifestValue}>{manifest.starterMode}</Text>
              </View>
              <View style={styles.manifestItem}>
                <Text style={styles.manifestLabel}>Screens</Text>
                <Text style={styles.manifestValue}>
                  {manifest.screens?.length || 0}
                </Text>
              </View>
            </View>
          </MV1Card>
        </View>

        {/* Development Roadmap */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Development Roadmap</Text>
          <MV1Card>
            <View style={styles.roadmap}>
              <View style={styles.roadmapItem}>
                <Text style={[styles.roadmapTitle, { color: mv1Skin.brand.success }]}>
                  ✓ Phase 1: MV1 Skin Layer
                </Text>
                <Text style={styles.roadmapDesc}>
                  Premium UI, theme engine, builder components
                </Text>
              </View>
              <View style={styles.roadmapItem}>
                <Text style={[styles.roadmapTitle, { color: mv1Skin.brand.primary }]}>
                  → Phase 2: Export Generator
                </Text>
                <Text style={styles.roadmapDesc}>
                  Generate real Expo projects from manifest
                </Text>
              </View>
              <View style={styles.roadmapItem}>
                <Text style={[styles.roadmapTitle, { color: mv1Skin.text.muted }]}>
                  · Phase 3: AI Layer
                </Text>
                <Text style={styles.roadmapDesc}>
                  AI-powered screen and code generation
                </Text>
              </View>
            </View>
          </MV1Card>
        </View>

        {/* CTA */}
        <View style={styles.section}>
          <MV1Button
            title="Export Coming Next"
            variant="disabled"
            fullWidth
          />
          <Text style={styles.ctaText}>
            Finish configuring your app, then export will be available in phase 2.
          </Text>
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
  section: {
    marginBottom: mv1Skin.spacing['2xl'],
    gap: mv1Skin.spacing.md,
  },
  title: {
    fontSize: mv1Skin.typography.fontSize2xl,
    color: mv1Skin.text.primary,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: mv1Skin.typography.fontSizeBase,
    color: mv1Skin.text.secondary,
  },
  cardTitle: {
    fontSize: mv1Skin.typography.fontSizeLg,
    color: mv1Skin.text.primary,
    fontWeight: '600',
    marginBottom: mv1Skin.spacing.md,
  },
  cardText: {
    fontSize: mv1Skin.typography.fontSizeBase,
    color: mv1Skin.text.secondary,
    lineHeight: mv1Skin.typography.lineHeightNormal,
    marginBottom: mv1Skin.spacing.md,
  },
  featureList: {
    gap: mv1Skin.spacing.sm,
  },
  feature: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.secondary,
  },
  sectionTitle: {
    fontSize: mv1Skin.typography.fontSizeLg,
    color: mv1Skin.text.primary,
    fontWeight: '600',
  },
  manifestGrid: {
    gap: mv1Skin.spacing.md,
  },
  manifestItem: {
    gap: mv1Skin.spacing.xs,
  },
  manifestLabel: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.secondary,
    fontWeight: '500',
  },
  manifestValue: {
    fontSize: mv1Skin.typography.fontSizeBase,
    color: mv1Skin.text.primary,
    fontWeight: '600',
  },
  roadmap: {
    gap: mv1Skin.spacing.lg,
  },
  roadmapItem: {
    gap: mv1Skin.spacing.sm,
  },
  roadmapTitle: {
    fontSize: mv1Skin.typography.fontSizeBase,
    fontWeight: '600',
  },
  roadmapDesc: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.secondary,
  },
  ctaText: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.muted,
    textAlign: 'center',
  },
  spacer: {
    height: mv1Skin.spacing['2xl'],
  },
});

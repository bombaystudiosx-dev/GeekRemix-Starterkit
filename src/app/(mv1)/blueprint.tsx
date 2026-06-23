
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useBuilder } from '../../lib/builder/BuilderContext';
import { mv1Skin } from '../../theme/skins/mv1';
import { MV1Shell, MV1Card, MV1StatusGrid } from '../../components/mv1';

export default function MV1Blueprint() {
  const { manifest, isValid } = useBuilder();

  return (
    <MV1Shell>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.title}>Blueprint Engine</Text>
          <Text style={styles.subtitle}>
            Complete app structure and configuration
          </Text>
        </View>

        {/* Validation Status */}
        <View style={styles.section}>
          <MV1StatusGrid
            pills={[
              { label: 'Valid', status: isValid ? 'active' : 'offline' },
              { label: 'Ready to Export', status: isValid ? 'active' : 'locked' },
            ]}
            columns={2}
          />
        </View>

        {/* App Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Configuration</Text>
          <MV1Card>
            <View style={styles.infoGrid}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>App Name:</Text>
                <Text style={styles.infoValue}>{manifest.appName}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Type:</Text>
                <Text style={styles.infoValue}>{manifest.appType}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Mode:</Text>
                <Text style={styles.infoValue}>{manifest.starterMode}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Theme:</Text>
                <Text style={styles.infoValue}>{manifest.theme}</Text>
              </View>
            </View>
          </MV1Card>
        </View>

        {/* Screens */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Screens ({manifest.screens?.length || 0})</Text>
          {manifest.screens && manifest.screens.length > 0 ? (
            <View style={styles.listGrid}>
              {manifest.screens.map((screen: any) => (
                <MV1Card key={screen.id}>
                  <Text style={styles.screenName}>{screen.name}</Text>
                  <Text style={styles.screenRoute}>{screen.route}</Text>
                  {screen.blocks && (
                    <Text style={styles.blockCount}>
                      {screen.blocks.length} block{screen.blocks.length !== 1 ? 's' : ''}
                    </Text>
                  )}
                </MV1Card>
              ))}
            </View>
          ) : (
            <Text style={styles.emptyText}>No screens configured</Text>
          )}
        </View>

        {/* JSON Preview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Manifest Preview</Text>
          <MV1Card>
            <View
              style={[
                styles.jsonPreview,
                { backgroundColor: mv1Skin.background.deepest },
              ]}
            >
              <Text style={styles.jsonText}>
                {JSON.stringify(manifest, null, 2).substring(0, 500)}...
              </Text>
            </View>
          </MV1Card>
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
  sectionTitle: {
    fontSize: mv1Skin.typography.fontSizeLg,
    color: mv1Skin.text.primary,
    fontWeight: '600',
  },
  infoGrid: {
    gap: mv1Skin.spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoLabel: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.secondary,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.primary,
    fontWeight: '600',
  },
  listGrid: {
    gap: mv1Skin.spacing.md,
  },
  screenName: {
    fontSize: mv1Skin.typography.fontSizeBase,
    color: mv1Skin.text.primary,
    fontWeight: '600',
  },
  screenRoute: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.secondary,
  },
  blockCount: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.brand.primary,
    marginTop: mv1Skin.spacing.xs,
  },
  emptyText: {
    fontSize: mv1Skin.typography.fontSizeBase,
    color: mv1Skin.text.muted,
  },
  jsonPreview: {
    padding: mv1Skin.spacing.md,
    borderRadius: mv1Skin.effects.borderRadiusMd,
  },
  jsonText: {
    fontSize: mv1Skin.typography.fontSizeXs,
    color: mv1Skin.text.secondary,
    fontFamily: 'monospace',
  },
  spacer: {
    height: mv1Skin.spacing['2xl'],
  },
});

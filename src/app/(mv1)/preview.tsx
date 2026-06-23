
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useBuilder } from '../../lib/builder/BuilderContext';
import { mv1Skin } from '../../theme/skins/mv1';
import { MV1Shell, MV1PhonePreview, MV1Card } from '../../components/mv1';

export default function MV1Preview() {
  const { manifest } = useBuilder();

  return (
    <MV1Shell>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.title}>App Preview</Text>
          <Text style={styles.subtitle}>
            Based on current configuration
          </Text>
        </View>

        {/* Phone Preview */}
        <View style={styles.previewSection}>
          <MV1PhonePreview>
            <View style={styles.phoneContent}>
              <View
                style={[
                  styles.phoneHeader,
                  {
                    backgroundColor: mv1Skin.brand.primary,
                  },
                ]}
              >
                <Text style={styles.phoneTitle}>{manifest.appName}</Text>
              </View>

              <View style={styles.phoneBody}>
                <Text style={styles.phoneSubtitle}>{manifest.appType}</Text>
                <Text style={styles.phoneDesc}>{manifest.description}</Text>

                {manifest.screens && manifest.screens.length > 0 && (
                  <View style={styles.screenList}>
                    <Text style={styles.screenListTitle}>Screens:</Text>
                    {manifest.screens.map((screen) => (
                      <Text key={screen.id} style={styles.screenItem}>
                        • {screen.name}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </MV1PhonePreview>
        </View>

        {/* Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Configuration Summary</Text>
          <MV1Card>
            <View style={styles.infoGrid}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>App Name</Text>
                <Text style={styles.infoValue}>{manifest.appName}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Type</Text>
                <Text style={styles.infoValue}>{manifest.appType}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Mode</Text>
                <Text style={styles.infoValue}>{manifest.starterMode}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Screens</Text>
                <Text style={styles.infoValue}>
                  {manifest.screens?.length || 0}
                </Text>
              </View>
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
  },
  previewSection: {
    alignItems: 'center',
    marginBottom: mv1Skin.spacing['3xl'],
  },
  phoneContent: {
    flex: 1,
    width: '100%',
  },
  phoneHeader: {
    paddingVertical: mv1Skin.spacing.md,
    paddingHorizontal: mv1Skin.spacing.md,
    alignItems: 'center',
  },
  phoneTitle: {
    color: '#000',
    fontSize: mv1Skin.typography.fontSizeLg,
    fontWeight: '700',
  },
  phoneBody: {
    flex: 1,
    paddingHorizontal: mv1Skin.spacing.md,
    paddingVertical: mv1Skin.spacing.lg,
    gap: mv1Skin.spacing.md,
  },
  phoneSubtitle: {
    color: mv1Skin.text.primary,
    fontSize: mv1Skin.typography.fontSizeBase,
    fontWeight: '600',
  },
  phoneDesc: {
    color: mv1Skin.text.secondary,
    fontSize: mv1Skin.typography.fontSizeSm,
    lineHeight: mv1Skin.typography.lineHeightNormal,
  },
  screenList: {
    gap: mv1Skin.spacing.sm,
  },
  screenListTitle: {
    color: mv1Skin.text.primary,
    fontSize: mv1Skin.typography.fontSizeSm,
    fontWeight: '600',
  },
  screenItem: {
    color: mv1Skin.text.secondary,
    fontSize: mv1Skin.typography.fontSizeSm,
  },
  sectionTitle: {
    fontSize: mv1Skin.typography.fontSizeLg,
    color: mv1Skin.text.primary,
    fontWeight: '600',
  },
  infoGrid: {
    gap: mv1Skin.spacing.md,
  },
  infoItem: {
    gap: mv1Skin.spacing.xs,
  },
  infoLabel: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.secondary,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: mv1Skin.typography.fontSizeBase,
    color: mv1Skin.text.primary,
    fontWeight: '600',
  },
  spacer: {
    height: mv1Skin.spacing['2xl'],
  },
});

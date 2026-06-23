
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useBuilder } from '../../lib/builder/BuilderContext';
import { getAllAppTypePresets } from '../../lib/builder/appTypePresets';
import { mv1Skin } from '../../theme/skins/mv1';
import { MV1Shell, MV1Card, MV1Button } from '../../components/mv1';

export default function MV1Templates() {
  const { selectPreset } = useBuilder();

  return (
    <MV1Shell>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.title}>Template Library</Text>
          <Text style={styles.subtitle}>
            Choose a starter template to kickstart your app
          </Text>
        </View>

        {/* Templates Grid */}
        <View style={styles.templatesGrid}>
          {getAllAppTypePresets().map((template: any) => (
            <MV1Card key={template.id} interactive>
              <Text style={styles.templateName}>{template.name}</Text>
              <Text style={styles.templateDesc}>{template.description}</Text>

              {template.recommendedScreens && (
                <Text style={styles.meta}>
                  {template.recommendedScreens} screens
                </Text>
              )}

              <View style={styles.tagRow}>
                {template.tags &&
                  template.tags.slice(0, 2).map((tag: any) => (
                    <View
                      key={tag}
                      style={[
                        styles.tag,
                        { backgroundColor: mv1Skin.variants.pill.inactive.bg },
                      ]}
                    >
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
              </View>

              <MV1Button
                title="Load Template"
                variant="primary"
                size="sm"
                onPress={() => selectPreset(template.id)}
              />
            </MV1Card>
          ))}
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
  templatesGrid: {
    gap: mv1Skin.spacing.md,
  },
  templateName: {
    fontSize: mv1Skin.typography.fontSizeBase,
    color: mv1Skin.text.primary,
    fontWeight: '600',
    marginBottom: mv1Skin.spacing.xs,
  },
  templateDesc: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.secondary,
    marginBottom: mv1Skin.spacing.sm,
    lineHeight: mv1Skin.typography.lineHeightNormal,
  },
  meta: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.brand.primary,
    marginBottom: mv1Skin.spacing.md,
  },
  tagRow: {
    flexDirection: 'row',
    gap: mv1Skin.spacing.sm,
    marginBottom: mv1Skin.spacing.md,
  },
  tag: {
    paddingHorizontal: mv1Skin.spacing.sm,
    paddingVertical: 4,
    borderRadius: mv1Skin.effects.borderRadiusMd,
  },
  tagText: {
    fontSize: mv1Skin.typography.fontSizeXs,
    color: mv1Skin.text.secondary,
  },
  spacer: {
    height: mv1Skin.spacing['2xl'],
  },
});

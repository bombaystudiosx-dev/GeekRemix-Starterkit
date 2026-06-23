import { View, Text, ScrollView, StyleSheet, TextInput } from 'react-native';
import { useBuilder } from '../../lib/builder/BuilderContext';
import { getAllAppTypePresets } from '../../lib/builder/appTypePresets';
import { MODE_PRESETS } from '../../lib/builder/modePresets';
import { getThemePresets } from '../../lib/builder/themePresets';
import { mv1Skin } from '../../theme/skins/mv1';
import { MV1Shell, MV1Card, MV1Button, MV1StatusGrid } from '../../components/mv1';

export default function MV1Builder() {
  const {
    manifest,
    updateAppName,
    updateAppDescription,
    selectAppType,
    selectTheme,
    selectStarterMode,
    isValid,
    isDirty,
  } = useBuilder();

  return (
    <MV1Shell>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {/* App Identity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. App Identity</Text>
          <View style={styles.field}>
            <Text style={styles.label}>App Name</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: mv1Skin.background.light,
                  color: mv1Skin.text.primary,
                  borderColor: mv1Skin.border.default,
                },
              ]}
              placeholder="App name"
              placeholderTextColor={mv1Skin.text.muted}
              value={manifest.appName}
              onChangeText={updateAppName}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[
                styles.input,
                styles.textArea,
                {
                  backgroundColor: mv1Skin.background.light,
                  color: mv1Skin.text.primary,
                  borderColor: mv1Skin.border.default,
                },
              ]}
              placeholder="Brief description"
              placeholderTextColor={mv1Skin.text.muted}
              value={manifest.description}
              onChangeText={updateAppDescription}
              multiline
              numberOfLines={3}
            />
          </View>
        </View>

        {/* App Type */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. App Type</Text>
          <View style={styles.presetGrid}>
            {getAllAppTypePresets().map((preset: any) => (
              <MV1Card
                key={preset.id}
                interactive
                onPress={() => selectAppType(preset.id)}
                elevated={manifest.appType === preset.id}
              >
                <Text style={styles.presetTitle}>{preset.name}</Text>
                <Text style={styles.presetDesc}>{preset.description}</Text>
              </MV1Card>
            ))}
          </View>
        </View>

        {/* Starter Mode */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. Starter Mode</Text>
          <View style={styles.presetGrid}>
            {Object.values(MODE_PRESETS).map((preset: any) => (
              <MV1Card
                key={preset.id}
                interactive
                onPress={() => selectStarterMode(preset.id)}
                elevated={manifest.starterMode === preset.id}
              >
                <Text style={styles.presetTitle}>{preset.name}</Text>
                <Text style={styles.presetDesc}>{preset.description}</Text>
              </MV1Card>
            ))}
          </View>
        </View>

        {/* Theme */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Theme Engine</Text>
          <View style={styles.presetGrid}>
            {getThemePresets().map((preset: any) => (
              <MV1Card
                key={preset.id}
                interactive
                onPress={() => selectTheme(preset.id)}
                elevated={manifest.theme === preset.id}
              >
                <Text style={styles.presetTitle}>{preset.name}</Text>
                <View
                  style={[
                    styles.colorPreview,
                    { backgroundColor: preset.colors?.primary || '#00ff66' },
                  ]}
                />
              </MV1Card>
            ))}
          </View>
        </View>

        {/* Status */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Builder Status</Text>
          <MV1StatusGrid
            pills={[
              { label: 'Valid', status: isValid ? 'active' : 'offline' },
              { label: 'Modified', status: isDirty ? 'active' : 'offline' },
            ]}
            columns={2}
          />
        </View>

        {/* Actions */}
        <View style={styles.section}>
          <View style={styles.buttonGroup}>
            <MV1Button title="Generate Preview" variant="primary" fullWidth />
            <MV1Button title="View Blueprint" variant="secondary" fullWidth />
            <MV1Button title="View Templates" variant="secondary" fullWidth />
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
  section: {
    marginBottom: mv1Skin.spacing['2xl'],
    gap: mv1Skin.spacing.md,
  },
  sectionTitle: {
    fontSize: mv1Skin.typography.fontSizeLg,
    color: mv1Skin.text.primary,
    fontWeight: '600',
  },
  field: {
    gap: mv1Skin.spacing.sm,
  },
  label: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.secondary,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderRadius: mv1Skin.effects.borderRadiusMd,
    paddingHorizontal: mv1Skin.spacing.md,
    paddingVertical: mv1Skin.spacing.sm,
    fontSize: mv1Skin.typography.fontSizeBase,
  },
  textArea: {
    paddingTop: mv1Skin.spacing.md,
    textAlignVertical: 'top',
  },
  presetGrid: {
    gap: mv1Skin.spacing.md,
  },
  presetTitle: {
    fontSize: mv1Skin.typography.fontSizeBase,
    color: mv1Skin.text.primary,
    fontWeight: '600',
    marginBottom: mv1Skin.spacing.xs,
  },
  presetDesc: {
    fontSize: mv1Skin.typography.fontSizeSm,
    color: mv1Skin.text.secondary,
  },
  colorPreview: {
    width: 40,
    height: 40,
    borderRadius: mv1Skin.effects.borderRadiusMd,
    marginTop: mv1Skin.spacing.sm,
  },
  buttonGroup: {
    gap: mv1Skin.spacing.md,
  },
  spacer: {
    height: mv1Skin.spacing['2xl'],
  },
});

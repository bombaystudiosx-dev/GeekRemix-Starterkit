
import { View, Text, StyleSheet } from 'react-native';
import { mv1Skin } from '../../theme/skins/mv1';

interface StatusPill {
  label: string;
  status: 'online' | 'active' | 'offline' | 'locked' | 'future';
}

interface MV1StatusGridProps {
  pills: StatusPill[];
  columns?: number;
}

export function MV1StatusGrid({ pills, columns = 2 }: MV1StatusGridProps) {
  const statusColors = {
    online: mv1Skin.brand.success,
    active: mv1Skin.brand.primary,
    offline: mv1Skin.text.muted,
    locked: mv1Skin.brand.danger,
    future: mv1Skin.text.secondary,
  };

  return (
    <View style={[styles.grid, { flexDirection: 'row', flexWrap: 'wrap' }]}>
      {pills.map((pill, idx) => (
        <View
          key={idx}
          style={[
            styles.pill,
            {
              width: `${100 / columns}%`,
            },
          ]}
        >
          <View
            style={[
              styles.pillContent,
              {
                backgroundColor: statusColors[pill.status],
                opacity: pill.status === 'future' ? 0.3 : 1,
              },
            ]}
          >
            <Text style={styles.pillLabel}>{pill.label}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: mv1Skin.spacing.md,
  },
  pill: {
    padding: mv1Skin.spacing.sm,
  },
  pillContent: {
    paddingVertical: mv1Skin.spacing.sm,
    paddingHorizontal: mv1Skin.spacing.md,
    borderRadius: mv1Skin.effects.borderRadiusMd,
    alignItems: 'center',
  },
  pillLabel: {
    color: mv1Skin.text.primary,
    fontSize: mv1Skin.typography.fontSizeSm,
    fontWeight: '600',
  },
});

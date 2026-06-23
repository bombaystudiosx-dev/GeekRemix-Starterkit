import { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { mv1Skin } from '../../theme/skins/mv1';

interface MV1CardProps {
  children: ReactNode;
  elevated?: boolean;
  interactive?: boolean;
  onPress?: () => void;
}

export function MV1Card({
  children,
  elevated = false,
  interactive = false,
  onPress,
}: MV1CardProps) {
  const cardStyle = interactive ? mv1Skin.variants.card.interactive : elevated ? mv1Skin.variants.card.elevated : mv1Skin.variants.card.default;

  return (
    <View
      onTouchEnd={interactive ? onPress : undefined}
      style={[
        styles.card,
        {
          backgroundColor: cardStyle.bg,
          borderColor: cardStyle.border,
          borderWidth: 1,
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: mv1Skin.effects.borderRadiusMd,
    padding: mv1Skin.spacing.md,
  },
});

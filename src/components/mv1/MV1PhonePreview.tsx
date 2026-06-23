import { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { mv1Skin } from '../../theme/skins/mv1';

interface MV1PhonePreviewProps {
  children: ReactNode;
}

export function MV1PhonePreview({ children }: MV1PhonePreviewProps) {
  return (
    <View style={styles.phoneFrame}>
      <View style={styles.phoneScreen}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  phoneFrame: {
    borderRadius: mv1Skin.effects.borderRadiusLg,
    borderWidth: 2,
    borderColor: mv1Skin.border.default,
    overflow: 'hidden',
    backgroundColor: mv1Skin.background.deep,
    aspectRatio: 9 / 16,
    maxWidth: 320,
    alignSelf: 'center',
  },
  phoneScreen: {
    flex: 1,
    backgroundColor: mv1Skin.background.elevated,
  },
});

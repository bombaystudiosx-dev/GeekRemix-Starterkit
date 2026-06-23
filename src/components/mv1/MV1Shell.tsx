import { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { mv1Skin } from '../../theme/skins/mv1';

interface MV1ShellProps {
  children: ReactNode;
  padding?: 'sm' | 'md' | 'lg';
  elevated?: boolean;
}

export function MV1Shell({
  children,
  padding = 'md',
  elevated = false,
}: MV1ShellProps) {
  const paddingValue = {
    sm: mv1Skin.spacing.sm,
    md: mv1Skin.spacing.md,
    lg: mv1Skin.spacing.lg,
  }[padding];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: elevated ? mv1Skin.background.light : mv1Skin.background.deep,
          padding: paddingValue,
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

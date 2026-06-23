import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { spacing } from '@/theme/tokens';

interface SectionProps {
  children: React.ReactNode;
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  style?: ViewStyle;
}

export function Section({
  children,
  gap = 'md',
  style
}: SectionProps) {
  const gapValue = {
    xs: spacing.xs,
    sm: spacing.sm,
    md: spacing.md,
    lg: spacing.lg,
    xl: spacing.xl
  }[gap];

  return (
    <View
      style={[
        styles.section,
        { gap: gapValue },
        style
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%'
  }
});

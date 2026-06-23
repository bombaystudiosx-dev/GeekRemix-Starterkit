import React from 'react';
import { ScrollView, StyleSheet, ViewStyle, SafeAreaView } from 'react-native';
import { colors, spacing } from '@/theme/tokens';

interface ScreenProps {
  children: React.ReactNode;
  scrollable?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export function Screen({
  children,
  scrollable = true,
  padding = 'lg',
  style
}: ScreenProps) {
  const paddingValue = {
    sm: spacing.sm,
    md: spacing.md,
    lg: spacing.lg
  }[padding];

  const content = (
    <SafeAreaView
      style={[
        styles.container,
        { paddingHorizontal: paddingValue },
        style
      ]}
    >
      {children}
    </SafeAreaView>
  );

  if (scrollable) {
    return (
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingVertical: paddingValue }}
      >
        {content}
      </ScrollView>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: colors.metalDark
  },
  container: {
    flex: 1,
    backgroundColor: colors.metalDark,
    justifyContent: 'flex-start'
  }
});

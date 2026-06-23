
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing } from '@/theme/tokens';

interface CardProps {
  children: React.ReactNode;
  variant?: 'flat' | 'elevated' | 'glass';
  padding?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export function Card({
  children,
  variant = 'elevated',
  padding = 'md',
  style
}: CardProps) {
  const variantStyles = {
    flat: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1
    },
    elevated: {
      backgroundColor: colors.surfaceElevated,
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.4,
      shadowRadius: 8,
      elevation: 4
    },
    glass: {
      backgroundColor: `${colors.surface}dd`,
      backdropFilter: 'blur(10px)',
      borderColor: `${colors.border}66`,
      borderWidth: 1
    }
  }[variant];

  const paddingStyles = {
    sm: { padding: spacing.sm },
    md: { padding: spacing.md },
    lg: { padding: spacing.lg }
  }[padding];

  return (
    <View
      style={[
        styles.card,
        variantStyles,
        paddingStyles,
        style
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12
  }
});

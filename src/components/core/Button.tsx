import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing } from '@/theme/tokens';

interface ButtonProps {
  onPress?: () => void;
  children: string;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  style?: ViewStyle;
}

export function Button({
  onPress,
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  style
}: ButtonProps) {
  const isDisabled = disabled;

  const buttonStyles = {
    primary: {
      backgroundColor: isDisabled ? colors.textMuted : colors.primary,
      borderColor: colors.primary
    },
    secondary: {
      backgroundColor: 'transparent',
      borderColor: colors.textSecondary
    },
    danger: {
      backgroundColor: isDisabled ? colors.textMuted : colors.danger,
      borderColor: colors.danger
    },
    ghost: {
      backgroundColor: 'transparent',
      borderColor: 'transparent'
    }
  }[variant];

  const sizeStyles = {
    sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
    md: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
    lg: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl }
  }[size];

  const textStyles = {
    sm: { fontSize: 12 },
    md: { fontSize: 14 },
    lg: { fontSize: 16 }
  }[size];

  const textColor =
    variant === 'secondary' || variant === 'ghost'
      ? colors.textPrimary
      : '#000000';

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        buttonStyles,
        sizeStyles,
        {
          borderWidth: 1,
          opacity: pressed ? 0.8 : 1,
          borderRadius: 6
        },
        style
      ]}
    >
      <Text
        style={[
          styles.text,
          textStyles,
          { color: isDisabled ? colors.textMuted : textColor }
        ]}
      >
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6
  },
  text: {
    fontWeight: '600'
  }
});


import { Pressable, Text, StyleSheet } from 'react-native';
import { mv1Skin } from '../../theme/skins/mv1';

interface MV1ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'disabled';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function MV1Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
}: MV1ButtonProps) {
  const variantStyles = mv1Skin.variants.button[variant];
  const sizeStyles = {
    sm: { paddingVertical: mv1Skin.spacing.xs, paddingHorizontal: mv1Skin.spacing.sm },
    md: { paddingVertical: mv1Skin.spacing.sm, paddingHorizontal: mv1Skin.spacing.md },
    lg: { paddingVertical: mv1Skin.spacing.md, paddingHorizontal: mv1Skin.spacing.lg },
  }[size];

  return (
    <Pressable
      onPress={variant === 'disabled' ? undefined : onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: variantStyles.bg,
          borderColor: (variantStyles as any).border || 'transparent',
          opacity: variant === 'disabled' ? 0.5 : pressed ? 0.8 : 1,
          ...sizeStyles,
          width: fullWidth ? '100%' : 'auto',
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: variantStyles.text,
            fontSize: mv1Skin.typography[size === 'sm' ? 'fontSizeSm' : size === 'lg' ? 'fontSizeLg' : 'fontSizeBase'],
          },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: mv1Skin.effects.borderRadiusMd,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
  },
});

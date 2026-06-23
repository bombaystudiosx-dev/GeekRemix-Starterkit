
import { TextInput, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing } from '@/theme/tokens';

interface InputProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  multiline?: boolean;
  editable?: boolean;
  style?: ViewStyle;
}

export function Input({
  placeholder,
  value,
  onChangeText,
  multiline = false,
  editable = true,
  style
}: InputProps) {
  return (
    <TextInput
      style={[
        styles.input,
        {
          minHeight: multiline ? 100 : 44,
          paddingVertical: spacing.md,
          paddingHorizontal: spacing.md
        },
        style
      ]}
      placeholder={placeholder}
      placeholderTextColor={colors.textMuted}
      value={value}
      onChangeText={onChangeText}
      multiline={multiline}
      editable={editable}
      selectionColor={colors.primary}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 8,
    color: colors.textPrimary,
    fontSize: 14,
    fontFamily: 'System'
  }
});

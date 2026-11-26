import type { Ref } from 'react';
import { Text, TextInput, View, type TextInputInstance, type TextInputProps } from 'react-native';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';

interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string | null;
  ref?: Ref<TextInputInstance>;
}

export default function TextField({ label, error, ref, style, ...inputProps }: TextFieldProps) {
  const styles = useStyles();
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        ref={ref}
        accessibilityLabel={label}
        placeholderTextColor={colors.muted}
        style={[styles.input, inputProps.multiline && styles.multiline, error ? styles.invalid : null, style]}
        {...inputProps}
      />
      {error ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  container: { gap: SPACING.xs },
  label: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, color: colors.text },
  input: {
    minHeight: 48,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: RADIUS.md,
    backgroundColor: colors.card,
    color: colors.text,
    fontSize: FONT_SIZE.md,
  },
  multiline: { minHeight: 140, textAlignVertical: 'top' },
  invalid: { borderColor: colors.danger },
  error: { fontSize: FONT_SIZE.sm, color: colors.danger },
}));

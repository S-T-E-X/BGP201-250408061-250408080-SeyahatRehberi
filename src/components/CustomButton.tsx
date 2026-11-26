import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import type { IconName } from '../constants/weather';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';

interface CustomButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
}

export default function CustomButton({ label, onPress, variant = 'primary', icon, loading, disabled }: CustomButtonProps) {
  const styles = useStyles();
  const { colors } = useTheme();
  const textColor = { primary: colors.onPrimary, secondary: colors.primary, danger: colors.danger }[variant];
  const inactive = Boolean(loading || disabled);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: Boolean(loading) }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [styles.button, styles[variant], (pressed || inactive) && styles.faded]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        icon && <MaterialCommunityIcons name={icon} size={FONT_SIZE.lg} color={textColor} />
      )}
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}

const useStyles = createStyles((colors) => ({
  button: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
  },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.primarySoft },
  danger: { backgroundColor: colors.dangerSoft },
  faded: { opacity: 0.6 },
  label: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.bold, flexShrink: 1, textAlign: 'center' },
}));

import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import { dayName, formatDate, fromIsoDate, toIsoDate } from '../utils/date';

export interface DateFieldProps {
  label: string;
  /** YYYY-AA-GG */
  value: string;
  onChange: (value: string) => void;
}

export default function DateField({ label, value, onChange }: DateFieldProps) {
  const styles = useStyles();
  const { isDark } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${formatDate(value)}`}
        onPress={() => setOpen((current) => !current)}
        style={styles.field}
      >
        <Text style={styles.value}>
          {formatDate(value)}, {dayName(value)}
        </Text>
      </Pressable>
      {open && (
        <DateTimePicker
          value={fromIsoDate(value)}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          themeVariant={isDark ? 'dark' : 'light'}
          onValueChange={(_event, date) => {
            setOpen(false);
            onChange(toIsoDate(date));
          }}
          onDismiss={() => setOpen(false)}
        />
      )}
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  container: { gap: SPACING.xs },
  label: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, color: colors.text },
  field: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: RADIUS.md,
    backgroundColor: colors.card,
  },
  value: { fontSize: FONT_SIZE.md, color: colors.text },
}));

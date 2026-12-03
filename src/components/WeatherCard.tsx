import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { weatherInfo } from '../constants/weather';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import type { WeatherReport } from '../types';
import { shortDayName } from '../utils/date';
import CustomButton from './CustomButton';

interface WeatherCardProps {
  weather: WeatherReport | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const VISIBLE_DAYS = 7;

export default function WeatherCard({ weather, loading, error, onRetry }: WeatherCardProps) {
  const styles = useStyles();
  const { colors } = useTheme();

  if (error) {
    return (
      <View style={[styles.card, styles.row]}>
        <Text style={styles.error}>{error}</Text>
        <CustomButton label="Tekrar dene" variant="secondary" onPress={onRetry} />
      </View>
    );
  }
  if (loading || !weather) {
    return (
      <View style={[styles.card, styles.row]}>
        <ActivityIndicator color={colors.primary} />
        <Text style={styles.label}>Hava durumu yükleniyor</Text>
      </View>
    );
  }

  const current = weatherInfo(weather.currentCode);
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <MaterialCommunityIcons name={current.icon} size={FONT_SIZE.xxl} color={colors.primary} />
        <Text style={styles.temperature}>{weather.currentTemp}°</Text>
        <Text style={styles.label}>{current.label}</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.days}>
        {weather.daily.slice(0, VISIBLE_DAYS).map((day, index) => (
          <View key={day.date} style={styles.day}>
            <Text style={styles.dayName}>{index === 0 ? 'Bugün' : shortDayName(day.date)}</Text>
            <MaterialCommunityIcons name={weatherInfo(day.code).icon} size={FONT_SIZE.xl} color={colors.muted} />
            <Text style={styles.dayTemp}>
              {day.max}° / {day.min}°
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  card: {
    padding: SPACING.lg,
    gap: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  temperature: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  label: { fontSize: FONT_SIZE.md, color: colors.muted },
  error: { flex: 1, fontSize: FONT_SIZE.md, color: colors.danger },
  days: { gap: SPACING.lg },
  day: { alignItems: 'center', gap: SPACING.xs },
  dayName: { fontSize: FONT_SIZE.xs, fontWeight: FONT_WEIGHT.medium, color: colors.text },
  dayTemp: { fontSize: FONT_SIZE.xs, color: colors.muted },
}));

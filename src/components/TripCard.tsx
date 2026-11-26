import { Pressable, Text, View } from 'react-native';
import { getCity } from '../constants/cities';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { createStyles } from '../hooks/createStyles';
import type { Trip } from '../types';
import { formatDate } from '../utils/date';
import PlacePhoto from './PlacePhoto';

export default function TripCard({ trip, onPress }: { trip: Trip; onPress: () => void }) {
  const styles = useStyles();
  const stops = trip.days.flatMap((day) => day.items).filter((item) => item.placeId !== null);
  const doneCount = stops.filter((item) => item.done).length;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <PlacePhoto imageId={trip.cityId} style={styles.photo} />
      <View style={styles.body}>
        <Text style={styles.title}>{trip.title}</Text>
        <Text style={styles.text}>
          {getCity(trip.cityId)?.name} · {trip.days.length} gün
        </Text>
        <Text style={styles.text}>{formatDate(trip.startDate)}</Text>
        <Text style={styles.progress}>
          {stops.length} duraktan {doneCount} tanesi gezildi
        </Text>
      </View>
    </Pressable>
  );
}

const useStyles = createStyles((colors) => ({
  card: {
    flexDirection: 'row',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.8 },
  photo: { width: 112 },
  body: { flex: 1, padding: SPACING.md, gap: SPACING.xs },
  title: { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  text: { fontSize: FONT_SIZE.sm, color: colors.muted },
  progress: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, color: colors.primary },
}));

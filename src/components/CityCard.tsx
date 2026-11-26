import { Pressable, Text, View } from 'react-native';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { createStyles } from '../hooks/createStyles';
import type { City } from '../types';
import PlacePhoto from './PlacePhoto';

interface CityCardProps {
  city: City;
  onPress: () => void;
}

export default function CityCard({ city, onPress }: CityCardProps) {
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${city.name}, ${city.country}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <PlacePhoto imageId={city.id} style={styles.photo} />
      <View style={styles.body}>
        <Text style={styles.name}>{city.name}</Text>
        <Text style={styles.country}>
          {city.country} · {city.places.length} öneri
        </Text>
        <Text style={styles.description}>{city.description}</Text>
      </View>
    </Pressable>
  );
}

const useStyles = createStyles((colors) => ({
  card: {
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.8 },
  photo: { height: 160 },
  body: { padding: SPACING.lg, gap: SPACING.xs },
  name: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  country: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, color: colors.primary },
  description: { fontSize: FONT_SIZE.md, color: colors.muted },
}));

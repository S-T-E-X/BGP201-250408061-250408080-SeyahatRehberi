import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import type { Place } from '../types';
import PlacePhoto from './PlacePhoto';

interface PlaceCardProps {
  place: Place;
  selected: boolean;
  onPress: () => void;
  onToggle: () => void;
}

export default function PlaceCard({ place, selected, onPress, onToggle }: PlaceCardProps) {
  const styles = useStyles();
  const { colors } = useTheme();
  return (
    <View style={[styles.card, selected && styles.selected]}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${place.name} ayrıntıları`} onPress={onPress} style={styles.main}>
        <PlacePhoto imageId={place.id} style={styles.photo} />
        <View style={styles.body}>
          <Text style={styles.name}>{place.name}</Text>
          <Text style={styles.description} numberOfLines={2}>
            {place.description}
          </Text>
          <Text style={[styles.duration, { color: colors[place.category] }]}>Yaklaşık {place.durationMin} dk</Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        accessibilityLabel={`${place.name} plana ekle`}
        onPress={onToggle}
        style={styles.toggle}
      >
        <MaterialCommunityIcons
          name={selected ? 'check-circle' : 'plus-circle-outline'}
          size={FONT_SIZE.xxl}
          color={colors.primary}
        />
      </Pressable>
    </View>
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
  selected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  main: { flex: 1, flexDirection: 'row' },
  photo: { width: 96, minHeight: 100 },
  body: { flex: 1, padding: SPACING.md, gap: SPACING.xs, justifyContent: 'center' },
  name: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  description: { fontSize: FONT_SIZE.sm, color: colors.muted },
  duration: { fontSize: FONT_SIZE.xs, fontWeight: FONT_WEIGHT.medium },
  toggle: { width: 56, alignItems: 'center', justifyContent: 'center' },
}));

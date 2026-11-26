import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';
import { FONT_SIZE, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';

interface StarRatingProps {
  rating: number;
  /** Verilmezse yıldızlar yalnızca gösterilir */
  onChange?: (rating: number) => void;
}

const STARS = [1, 2, 3, 4, 5];

export default function StarRating({ rating, onChange }: StarRatingProps) {
  const styles = useStyles();
  const { colors } = useTheme();
  const icon = (star: number, size: number) => (
    <MaterialCommunityIcons name={star <= rating ? 'star' : 'star-outline'} size={size} color={colors.star} />
  );
  if (!onChange) {
    return (
      <View style={styles.row} accessible accessibilityLabel={`5 üzerinden ${rating} puan`}>
        {STARS.map((star) => (
          <View key={star}>{icon(star, FONT_SIZE.lg)}</View>
        ))}
      </View>
    );
  }
  return (
    <View style={styles.row}>
      {STARS.map((star) => (
        <Pressable
          key={star}
          accessibilityRole="button"
          accessibilityLabel={`${star} puan ver`}
          accessibilityState={{ selected: star === rating }}
          onPress={() => onChange(star)}
          style={styles.touch}
        >
          {icon(star, SPACING.xxl)}
        </Pressable>
      ))}
    </View>
  );
}

const useStyles = createStyles(() => ({
  row: { flexDirection: 'row' },
  touch: { padding: SPACING.sm },
}));

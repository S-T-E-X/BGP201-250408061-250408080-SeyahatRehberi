import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { getPlace } from '../constants/cities';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import type { PlanItem } from '../types';
import PlacePhoto from './PlacePhoto';

interface PlanItemRowProps {
  item: PlanItem;
  onPress: () => void;
  onToggleDone: () => void;
}

/** Gezi planındaki tek satır: saat, yer, ne yapılacağı ve fotoğraf */
export default function PlanItemRow({ item, onPress, onToggleDone }: PlanItemRowProps) {
  const styles = useStyles();
  const { colors } = useTheme();
  const place = getPlace(item.placeId);
  return (
    <View style={styles.row}>
      <View style={styles.timeColumn}>
        <Text style={styles.time}>{item.time}</Text>
        <Text style={styles.endTime}>{item.endTime}</Text>
      </View>
      <View style={[styles.card, item.done && styles.done]}>
        <Pressable
          accessibilityRole={place ? 'button' : undefined}
          disabled={!place}
          onPress={onPress}
        >
          {place && <PlacePhoto imageId={place.id} style={styles.photo} />}
          <View style={styles.body}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.note}>{item.note}</Text>
          </View>
        </Pressable>
        {place && (
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: item.done }}
            onPress={onToggleDone}
            style={styles.check}
          >
            <MaterialCommunityIcons
              name={item.done ? 'check-circle' : 'checkbox-blank-circle-outline'}
              size={FONT_SIZE.xl}
              color={item.done ? colors.success : colors.muted}
            />
            <Text style={styles.checkLabel}>{item.done ? 'Gezildi' : 'Gezdim olarak işaretle'}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  row: { flexDirection: 'row', gap: SPACING.md },
  timeColumn: { width: 48, paddingTop: SPACING.md },
  time: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.bold, color: colors.primary },
  endTime: { fontSize: FONT_SIZE.xs, color: colors.muted },
  card: {
    flex: 1,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  done: { borderColor: colors.success },
  photo: { height: 120 },
  body: { padding: SPACING.md, gap: SPACING.xs },
  title: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  note: { fontSize: FONT_SIZE.sm, color: colors.muted },
  check: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  checkLabel: { fontSize: FONT_SIZE.sm, color: colors.text },
}));

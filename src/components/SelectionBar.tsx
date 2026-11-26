import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FONT_SIZE, FONT_WEIGHT, SPACING } from '../constants/theme';
import { createStyles } from '../hooks/createStyles';
import CustomButton from './CustomButton';

/** Seçilen yer sayısını ve plan butonunu ekranın altında sabit tutar */
export default function SelectionBar({ count, onContinue }: { count: number; onContinue: () => void }) {
  const styles = useStyles();
  const { bottom } = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(bottom, SPACING.md) }]}>
      <Text style={styles.text}>{count === 0 ? 'Yer seçmek için + simgesine dokun' : `${count} yer seçildi`}</Text>
      <CustomButton label="Plan yap" icon="calendar-check" onPress={onContinue} disabled={count === 0} />
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.card,
  },
  text: { flex: 1, fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.medium, color: colors.text },
}));

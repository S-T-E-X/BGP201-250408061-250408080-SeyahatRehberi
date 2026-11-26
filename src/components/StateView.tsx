import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ActivityIndicator, Text, View } from 'react-native';
import { FONT_SIZE, FONT_WEIGHT, SPACING } from '../constants/theme';
import type { IconName } from '../constants/weather';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import CustomButton from './CustomButton';

interface StateViewProps {
  /** loading ise dönen simge, değilse verilen ikon gösterilir */
  loading?: boolean;
  icon?: IconName;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Yükleniyor, hata ve boş liste durumlarının ortak görünümü */
export default function StateView({ loading, icon, title, message, actionLabel, onAction }: StateViewProps) {
  const styles = useStyles();
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : (
        icon && <MaterialCommunityIcons name={icon} size={SPACING.xxl + SPACING.lg} color={colors.muted} />
      )}
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel && onAction ? <CustomButton label={actionLabel} onPress={onAction} variant="secondary" /> : null}
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  container: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: SPACING.md, padding: SPACING.xxl },
  title: { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold, color: colors.text, textAlign: 'center' },
  message: { fontSize: FONT_SIZE.md, color: colors.muted, textAlign: 'center' },
}));

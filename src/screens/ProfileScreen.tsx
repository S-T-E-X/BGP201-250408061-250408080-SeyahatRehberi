import { Text, View } from 'react-native';
import Chip from '../components/Chip';
import CustomButton from '../components/CustomButton';
import FormScreen from '../components/FormScreen';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useTheme, type ThemeMode } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import { isFirebaseReady } from '../services/firebase';
import { confirmAction, showMessage } from '../utils/confirm';

const THEME_OPTIONS: { mode: ThemeMode; label: string }[] = [
  { mode: 'system', label: 'Telefonla aynı' },
  { mode: 'light', label: 'Açık' },
  { mode: 'dark', label: 'Koyu' },
];

export default function ProfileScreen() {
  const styles = useStyles();
  const { user, logout } = useAuth();
  const { mode, setMode } = useTheme();
  const { trips, journal, photos } = useData();

  const visitedCount = new Set(
    trips.items.flatMap((trip) => trip.days.flatMap((day) => day.items.filter((item) => item.done).map((item) => item.placeId))),
  ).size;
  const stats = [
    { label: 'Plan', value: trips.items.length },
    { label: 'Gezilen yer', value: visitedCount },
    { label: 'Not', value: journal.items.length },
    { label: 'Fotoğraf', value: photos.items.length },
  ];

  const handleLogout = async () => {
    if (!(await confirmAction('Çıkış yapılsın mı?', 'Verilerin silinmez, tekrar girince görebilirsin.', 'Çıkış yap'))) return;
    try {
      await logout();
    } catch {
      showMessage('Çıkış yapılamadı', 'Tekrar dene.');
    }
  };

  return (
    <FormScreen>
      <View style={styles.card}>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.text}>{user?.email}</Text>
        {!isFirebaseReady && <Text style={styles.text}>Veriler yalnızca bu telefonda saklanıyor.</Text>}
      </View>
      <View style={styles.stats}>
        {stats.map((stat) => (
          <View key={stat.label} style={styles.stat}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.text}>{stat.label}</Text>
          </View>
        ))}
      </View>
      <View style={styles.group}>
        <Text style={styles.heading}>Görünüm</Text>
        <View style={styles.chips}>
          {THEME_OPTIONS.map((option) => (
            <Chip key={option.mode} label={option.label} selected={mode === option.mode} onPress={() => setMode(option.mode)} />
          ))}
        </View>
      </View>
      <Text style={styles.text}>
        Şehir fotoğrafları Wikimedia Commons, hava durumu Open-Meteo kaynağından alınır.
      </Text>
      <CustomButton label="Çıkış yap" icon="logout" variant="danger" onPress={handleLogout} />
    </FormScreen>
  );
}

const useStyles = createStyles((colors) => ({
  card: { gap: SPACING.xs, padding: SPACING.lg, borderRadius: RADIUS.md, backgroundColor: colors.primarySoft },
  name: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  text: { fontSize: FONT_SIZE.sm, color: colors.muted },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  stat: {
    flexGrow: 1,
    flexBasis: '45%',
    padding: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  statValue: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.bold, color: colors.primary },
  group: { gap: SPACING.sm },
  heading: { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
}));

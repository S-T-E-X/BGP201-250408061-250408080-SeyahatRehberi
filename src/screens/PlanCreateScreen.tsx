import { useState } from 'react';
import { Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import DateField from '../components/DateField';
import FormScreen from '../components/FormScreen';
import StateView from '../components/StateView';
import TextField from '../components/TextField';
import { getCity, getPlace } from '../constants/cities';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useData } from '../context/DataContext';
import { createStyles } from '../hooks/createStyles';
import type { RootScreenProps } from '../navigation/types';
import type { Place } from '../types';
import { showMessage } from '../utils/confirm';
import { toIsoDate } from '../utils/date';
import { createPlan } from '../utils/planner';
import { createId } from '../utils/text';
import { MAX_TRIP_DAYS, validateTitle } from '../utils/validation';

const VISITS_PER_DAY = 3;

export default function PlanCreateScreen({ navigation, route }: RootScreenProps<'PlanCreate'>) {
  const styles = useStyles();
  const { trips } = useData();
  const city = getCity(route.params.cityId);
  const places = route.params.placeIds.map(getPlace).filter((place): place is Place => place !== undefined);
  const visitCount = places.filter((place) => place.category !== 'food').length;

  const [tripId] = useState(createId);
  const [title, setTitle] = useState(city ? `${city.name} gezisi` : '');
  const [titleError, setTitleError] = useState<string | null>(null);
  const [startDate, setStartDate] = useState(toIsoDate(new Date()));
  const [dayCount, setDayCount] = useState(Math.min(MAX_TRIP_DAYS, Math.max(1, Math.ceil(visitCount / VISITS_PER_DAY))));
  const [saving, setSaving] = useState(false);

  if (!city || places.length === 0) return <StateView icon="map-marker-off-outline" title="Önce şehirden yer seç" />;

  const handleCreate = async () => {
    const error = validateTitle(title);
    setTitleError(error);
    if (error) return;
    setSaving(true);
    try {
      const plan = createPlan(places, dayCount);
      await trips.add({ id: tripId, cityId: city.id, title: title.trim(), startDate, createdAt: Date.now(), ...plan });
      navigation.popToTop();
      navigation.navigate('PlanDetail', { tripId });
    } catch {
      showMessage('Plan kaydedilemedi', 'Bağlantını kontrol edip tekrar dene.');
      setSaving(false);
    }
  };

  return (
    <FormScreen>
      <TextField label="Planın adı" value={title} onChangeText={setTitle} error={titleError} maxLength={60} />
      <DateField label="Başlangıç tarihi" value={startDate} onChange={setStartDate} />
      <View style={styles.group}>
        <Text style={styles.label}>Kaç gün?</Text>
        <View style={styles.stepper}>
          <CustomButton
            label="Azalt"
            icon="minus"
            variant="secondary"
            disabled={dayCount <= 1}
            onPress={() => setDayCount((count) => count - 1)}
          />
          <Text accessibilityLiveRegion="polite" style={styles.count}>
            {dayCount} gün
          </Text>
          <CustomButton
            label="Artır"
            icon="plus"
            variant="secondary"
            disabled={dayCount >= MAX_TRIP_DAYS}
            onPress={() => setDayCount((count) => count + 1)}
          />
        </View>
      </View>
      <View style={styles.group}>
        <Text style={styles.label}>Seçtiğin yerler ({places.length})</Text>
        <View style={styles.places}>
          {places.map((place) => (
            <Text key={place.id} style={styles.place}>
              {place.name}
            </Text>
          ))}
        </View>
      </View>
      <CustomButton label="Planı oluştur" icon="calendar-check" onPress={handleCreate} loading={saving} />
    </FormScreen>
  );
}

const useStyles = createStyles((colors) => ({
  group: { gap: SPACING.sm },
  label: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, color: colors.text },
  stepper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: SPACING.md },
  count: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  places: {
    gap: SPACING.sm,
    padding: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  place: { fontSize: FONT_SIZE.md, color: colors.text },
}));

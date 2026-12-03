import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLayoutEffect, useState } from 'react';
import { SectionList, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import DateField from '../components/DateField';
import PlanItemRow from '../components/PlanItemRow';
import StateView from '../components/StateView';
import { getCity, getPlace } from '../constants/cities';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { weatherInfo } from '../constants/weather';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import { useWeather } from '../hooks/useWeather';
import type { RootScreenProps } from '../navigation/types';
import type { Trip } from '../types';
import { confirmAction, showMessage } from '../utils/confirm';
import { addDays, dayName, formatDate } from '../utils/date';

export default function PlanDetailScreen({ navigation, route }: RootScreenProps<'PlanDetail'>) {
  const styles = useStyles();
  const { colors } = useTheme();
  const { trips } = useData();
  const trip = trips.items.find((item) => item.id === route.params.tripId);
  const { weather } = useWeather(getCity(trip?.cityId ?? null));
  const [deleting, setDeleting] = useState(false);

  useLayoutEffect(() => {
    if (trip) navigation.setOptions({ title: trip.title });
  }, [navigation, trip]);

  if (!trip) return <StateView loading={trips.loading} icon="calendar-remove-outline" title={trips.loading ? 'Plan yükleniyor' : 'Plan bulunamadı'} />;

  const saveChanges = async (changes: Partial<Trip>) => {
    try {
      await trips.update(trip.id, changes);
    } catch {
      showMessage('Değişiklik kaydedilemedi', 'Bağlantını kontrol edip tekrar dene.');
    }
  };

  const toggleDone = (dayIndex: number, key: string) =>
    saveChanges({
      days: trip.days.map((day, index) =>
        index === dayIndex
          ? { items: day.items.map((item) => (item.key === key ? { ...item, done: !item.done } : item)) }
          : day,
      ),
    });

  const handleDelete = async () => {
    if (!(await confirmAction('Plan silinsin mi?', `"${trip.title}" kalıcı olarak silinecek.`, 'Sil'))) return;
    setDeleting(true);
    try {
      await trips.remove(trip.id);
      navigation.goBack();
    } catch {
      showMessage('Plan silinemedi', 'Bağlantını kontrol edip tekrar dene.');
      setDeleting(false);
    }
  };

  const sections = trip.days.map((day, index) => ({
    index,
    date: addDays(trip.startDate, index),
    data: day.items,
  }));
  const unscheduled = trip.unscheduledIds.map((id) => getPlace(id)?.name).filter(Boolean);

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item, index) => `${item.key}-${index}`}
      stickySectionHeadersEnabled={false}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.header}>
          <DateField label="Başlangıç tarihi" value={trip.startDate} onChange={(startDate) => saveChanges({ startDate })} />
          {unscheduled.length > 0 && (
            <Text style={styles.warning}>
              Süreye sığmayan yerler: {unscheduled.join(', ')}. Daha fazla günle yeni bir plan yapabilirsin.
            </Text>
          )}
        </View>
      }
      renderSectionHeader={({ section }) => {
        const forecast = weather?.daily.find((day) => day.date === section.date);
        return (
          <View style={styles.dayHeader}>
            <View style={styles.dayTexts}>
              <Text style={styles.dayTitle}>{section.index + 1}. gün</Text>
              <Text style={styles.dayDate}>
                {formatDate(section.date)}, {dayName(section.date)}
              </Text>
            </View>
            {forecast && (
              <View style={styles.forecast}>
                <MaterialCommunityIcons name={weatherInfo(forecast.code).icon} size={FONT_SIZE.xl} color={colors.primary} />
                <Text style={styles.dayDate}>
                  {forecast.max}° / {forecast.min}°
                </Text>
              </View>
            )}
          </View>
        );
      }}
      renderItem={({ item, section }) => (
        <PlanItemRow
          item={item}
          onPress={() => item.placeId && navigation.navigate('PlaceDetail', { placeId: item.placeId })}
          onToggleDone={() => toggleDone(section.index, item.key)}
        />
      )}
      renderSectionFooter={({ section }) =>
        section.data.length === 0 ? <Text style={styles.free}>Serbest gün: şehri kendi temponda keşfet.</Text> : null
      }
      ListFooterComponent={
        <View style={styles.footer}>
          <CustomButton
            label="Bu gezi için not yaz"
            icon="notebook-edit-outline"
            variant="secondary"
            onPress={() => navigation.navigate('JournalForm', { cityId: trip.cityId })}
          />
          <CustomButton label="Planı sil" icon="trash-can-outline" variant="danger" onPress={handleDelete} loading={deleting} />
        </View>
      }
    />
  );
}

const useStyles = createStyles((colors) => ({
  list: { padding: SPACING.lg, gap: SPACING.md },
  header: { gap: SPACING.md },
  warning: {
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: colors.dangerSoft,
    fontSize: FONT_SIZE.sm,
    color: colors.text,
  },
  dayHeader: { flexDirection: 'row', alignItems: 'center', marginTop: SPACING.lg },
  dayTexts: { flex: 1 },
  dayTitle: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  dayDate: { fontSize: FONT_SIZE.sm, color: colors.muted },
  forecast: { alignItems: 'center' },
  free: { fontSize: FONT_SIZE.md, color: colors.muted },
  footer: { gap: SPACING.md, marginTop: SPACING.xl, marginBottom: SPACING.xl },
}));

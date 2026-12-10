import { useLayoutEffect, useMemo, useState } from 'react';
import { RefreshControl, SectionList, Text, View } from 'react-native';
import Chip from '../components/Chip';
import PlaceCard from '../components/PlaceCard';
import PlacePhoto from '../components/PlacePhoto';
import SelectionBar from '../components/SelectionBar';
import StateView from '../components/StateView';
import WeatherCard from '../components/WeatherCard';
import { CATEGORY_LABELS, getCity } from '../constants/cities';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import { useWeather } from '../hooks/useWeather';
import type { RootScreenProps } from '../navigation/types';
import type { PlaceCategory } from '../types';

const CATEGORIES: PlaceCategory[] = ['sight', 'museum', 'food'];

export default function CityDetailScreen({ navigation, route }: RootScreenProps<'CityDetail'>) {
  const styles = useStyles();
  const { colors } = useTheme();
  const city = getCity(route.params.cityId);
  const { weather, loading, error, reload } = useWeather(city);
  const [filter, setFilter] = useState<PlaceCategory | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useLayoutEffect(() => {
    if (city) navigation.setOptions({ title: city.name });
  }, [navigation, city]);

  const sections = useMemo(
    () =>
      CATEGORIES.filter((category) => !filter || category === filter).map((category) => ({
        title: CATEGORY_LABELS[category],
        data: city?.places.filter((place) => place.category === category) ?? [],
      })),
    [city, filter],
  );

  if (!city) return <StateView icon="map-marker-off-outline" title="Şehir bulunamadı" />;

  const toggle = (id: string) =>
    setSelectedIds((ids) => (ids.includes(id) ? ids.filter((old) => old !== id) : [...ids, id]));

  return (
    <View style={styles.screen}>
      <SectionList
        sections={sections}
        keyExtractor={(place) => place.id}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.list}
        extraData={selectedIds}
        refreshControl={
          <RefreshControl refreshing={loading && weather !== null} onRefresh={reload} tintColor={colors.primary} />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <PlacePhoto imageId={city.id} style={styles.photo} />
            <Text style={styles.description}>{city.description}</Text>
            <WeatherCard weather={weather} loading={loading} error={error} onRetry={reload} />
            <View style={styles.chips}>
              <Chip label="Tümü" selected={!filter} onPress={() => setFilter(null)} />
              {CATEGORIES.map((category) => (
                <Chip
                  key={category}
                  label={CATEGORY_LABELS[category]}
                  selected={filter === category}
                  onPress={() => setFilter(category)}
                />
              ))}
            </View>
          </View>
        }
        renderSectionHeader={({ section }) => <Text style={styles.sectionTitle}>{section.title}</Text>}
        renderItem={({ item }) => (
          <PlaceCard
            place={item}
            selected={selectedIds.includes(item.id)}
            onPress={() => navigation.navigate('PlaceDetail', { placeId: item.id })}
            onToggle={() => toggle(item.id)}
          />
        )}
      />
      <SelectionBar
        count={selectedIds.length}
        onContinue={() => navigation.navigate('PlanCreate', { cityId: city.id, placeIds: selectedIds })}
      />
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  screen: { flex: 1 },
  list: { padding: SPACING.lg, gap: SPACING.md },
  header: { gap: SPACING.lg },
  photo: { height: 200, borderRadius: RADIUS.lg },
  description: { fontSize: FONT_SIZE.md, color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  sectionTitle: { marginTop: SPACING.md, fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold, color: colors.text },
}));

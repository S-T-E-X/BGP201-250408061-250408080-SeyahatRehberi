import { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';
import Chip from '../components/Chip';
import CityCard from '../components/CityCard';
import StateView from '../components/StateView';
import TextField from '../components/TextField';
import { CITIES } from '../constants/cities';
import { SPACING } from '../constants/theme';
import { createStyles } from '../hooks/createStyles';
import type { TabScreenProps } from '../navigation/types';
import { normalizeText } from '../utils/text';

type Region = 'all' | 'turkey' | 'abroad';

const REGIONS: { id: Region; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'turkey', label: 'Türkiye' },
  { id: 'abroad', label: 'Yurt dışı' },
];

export default function HomeScreen({ navigation }: TabScreenProps<'Home'>) {
  const styles = useStyles();
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState<Region>('all');

  const cities = useMemo(() => {
    const term = normalizeText(search.trim());
    return CITIES.filter((city) => {
      if (region !== 'all' && (city.country === 'Türkiye') !== (region === 'turkey')) return false;
      // Şehir adının yanında içindeki yerler de aranır
      return [city.name, city.country, ...city.places.map((place) => place.name)].some((text) =>
        normalizeText(text).includes(term),
      );
    });
  }, [search, region]);

  return (
    <FlatList
      data={cities}
      keyExtractor={(city) => city.id}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <CityCard city={item} onPress={() => navigation.navigate('CityDetail', { cityId: item.id })} />
      )}
      ListHeaderComponent={
        <View style={styles.header}>
          <TextField
            label="Nereye gidiyorsun?"
            placeholder="Şehir veya yer ara"
            value={search}
            onChangeText={setSearch}
            autoCorrect={false}
            returnKeyType="search"
          />
          <View style={styles.chips}>
            {REGIONS.map((item) => (
              <Chip key={item.id} label={item.label} selected={region === item.id} onPress={() => setRegion(item.id)} />
            ))}
          </View>
        </View>
      }
      ListEmptyComponent={
        <StateView icon="map-search-outline" title="Sonuç bulunamadı" message="Başka bir şehir veya yer adı dene." />
      }
    />
  );
}

const useStyles = createStyles(() => ({
  list: { flexGrow: 1, padding: SPACING.lg, gap: SPACING.lg },
  header: { gap: SPACING.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
}));

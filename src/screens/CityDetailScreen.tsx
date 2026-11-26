import { useState } from 'react';
import { View } from 'react-native';
import FormScreen from '../components/FormScreen';
import PlaceCard from '../components/PlaceCard';
import SelectionBar from '../components/SelectionBar';
import StateView from '../components/StateView';
import { getCity } from '../constants/cities';
import { createStyles } from '../hooks/createStyles';
import type { RootScreenProps } from '../navigation/types';

export default function CityDetailScreen({ navigation, route }: RootScreenProps<'CityDetail'>) {
  const styles = useStyles();
  const city = getCity(route.params.cityId);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  if (!city) return <StateView icon="map-marker-off-outline" title="Şehir bulunamadı" />;

  const toggle = (id: string) =>
    setSelectedIds((ids) => (ids.includes(id) ? ids.filter((old) => old !== id) : [...ids, id]));

  return (
    <View style={styles.screen}>
      <FormScreen>
        {city.places.map((place) => (
          <PlaceCard
            key={place.id}
            place={place}
            selected={selectedIds.includes(place.id)}
            onPress={() => toggle(place.id)}
            onToggle={() => toggle(place.id)}
          />
        ))}
      </FormScreen>
      <SelectionBar
        count={selectedIds.length}
        onContinue={() => navigation.navigate('PlanCreate', { cityId: city.id, placeIds: selectedIds })}
      />
    </View>
  );
}

const useStyles = createStyles(() => ({
  screen: { flex: 1 },
}));

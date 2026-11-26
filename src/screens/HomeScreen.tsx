import CityCard from '../components/CityCard';
import FormScreen from '../components/FormScreen';
import { CITIES } from '../constants/cities';
import type { TabScreenProps } from '../navigation/types';

export default function HomeScreen({ navigation }: TabScreenProps<'Home'>) {
  return (
    <FormScreen>
      {CITIES.map((city) => (
        <CityCard key={city.id} city={city} onPress={() => navigation.navigate('CityDetail', { cityId: city.id })} />
      ))}
    </FormScreen>
  );
}

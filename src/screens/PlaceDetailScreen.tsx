import { Linking, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import FormScreen from '../components/FormScreen';
import PlacePhoto from '../components/PlacePhoto';
import ReviewSection from '../components/ReviewSection';
import StateView from '../components/StateView';
import { CATEGORY_LABELS, getCityOfPlace, getPlace } from '../constants/cities';
import { PLACE_IMAGES } from '../constants/images';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { createStyles } from '../hooks/createStyles';
import type { RootScreenProps } from '../navigation/types';
import { showMessage } from '../utils/confirm';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=';

export default function PlaceDetailScreen({ route }: RootScreenProps<'PlaceDetail'>) {
  const styles = useStyles();
  const place = getPlace(route.params.placeId);
  const city = getCityOfPlace(route.params.placeId);
  if (!place || !city) return <StateView icon="map-marker-off-outline" title="Yer bulunamadı" />;

  const openMap = async () => {
    try {
      await Linking.openURL(MAPS_URL + encodeURIComponent(`${place.name}, ${city.name}`));
    } catch {
      showMessage('Harita açılamadı', 'Telefonunda harita veya tarayıcı uygulaması bulunamadı.');
    }
  };

  const credit = PLACE_IMAGES[place.id]?.credit;
  return (
    <FormScreen>
      <View>
        <PlacePhoto imageId={place.id} style={styles.photo} />
        {credit ? <Text style={styles.credit}>Fotoğraf: {credit}</Text> : null}
      </View>
      <View style={styles.info}>
        <Text style={styles.category}>
          {CATEGORY_LABELS[place.category]} · {city.name}
        </Text>
        <Text style={styles.name}>{place.name}</Text>
        <Text style={styles.text}>{place.description}</Text>
        <Text style={styles.text}>{place.tip}</Text>
        <Text style={styles.muted}>
          Yaklaşık {place.durationMin} dakika ayır. Gitmeden önce açık gün ve saatlerini kontrol et.
        </Text>
      </View>
      <CustomButton label="Haritada aç" icon="map-marker-outline" variant="secondary" onPress={openMap} />
      <ReviewSection placeId={place.id} />
    </FormScreen>
  );
}

const useStyles = createStyles((colors) => ({
  photo: { height: 240, borderRadius: RADIUS.lg },
  credit: { marginTop: SPACING.xs, fontSize: FONT_SIZE.xs, color: colors.muted },
  info: { gap: SPACING.sm },
  category: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, color: colors.primary },
  name: { fontSize: FONT_SIZE.xxl, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  text: { fontSize: FONT_SIZE.md, color: colors.text },
  muted: { fontSize: FONT_SIZE.sm, color: colors.muted },
}));

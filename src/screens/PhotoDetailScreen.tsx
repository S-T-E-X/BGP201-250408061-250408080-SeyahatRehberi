import { Image } from 'expo-image';
import { useState } from 'react';
import { Text, View } from 'react-native';
import Chip from '../components/Chip';
import CityPicker from '../components/CityPicker';
import CustomButton from '../components/CustomButton';
import FormScreen from '../components/FormScreen';
import StateView from '../components/StateView';
import TextField from '../components/TextField';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useData } from '../context/DataContext';
import { createStyles } from '../hooks/createStyles';
import { usePhotoActions } from '../hooks/usePhotoActions';
import type { RootScreenProps } from '../navigation/types';
import { photoUri } from '../services/media';
import { confirmAction, showMessage } from '../utils/confirm';

export default function PhotoDetailScreen({ navigation, route }: RootScreenProps<'PhotoDetail'>) {
  const styles = useStyles();
  const { photos, albums } = useData();
  const { removePhoto } = usePhotoActions();
  const photo = photos.items.find((item) => item.id === route.params.photoId);
  const [caption, setCaption] = useState(photo?.caption ?? '');
  const [cityId, setCityId] = useState(photo?.cityId ?? null);
  const [albumId, setAlbumId] = useState(photo?.albumId ?? null);
  const [missing, setMissing] = useState(false);
  const [saving, setSaving] = useState(false);
  if (!photo) return <StateView icon="image-off-outline" title="Fotoğraf bulunamadı" />;

  const handleSave = async () => {
    setSaving(true);
    try {
      await photos.update(photo.id, { caption: caption.trim(), cityId, albumId });
      navigation.goBack();
    } catch {
      showMessage('Fotoğraf güncellenemedi', 'Bağlantını kontrol edip tekrar dene.');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!(await confirmAction('Fotoğraf silinsin mi?', 'Uygulamadaki kopyası kalıcı olarak silinecek.', 'Sil'))) return;
    try {
      await removePhoto(photo);
      navigation.goBack();
    } catch {
      showMessage('Fotoğraf silinemedi', 'Bağlantını kontrol edip tekrar dene.');
    }
  };

  return (
    <FormScreen>
      {missing ? (
        <StateView
          icon="image-off-outline"
          title="Dosya bu cihazda yok"
          message="Fotoğraf dosyaları yalnızca eklendikleri telefonda saklanır."
        />
      ) : (
        <Image
          source={{ uri: photoUri(photo.file) }}
          style={styles.image}
          contentFit="contain"
          accessibilityLabel={photo.caption || 'Gezi fotoğrafı'}
          onError={() => setMissing(true)}
        />
      )}
      <TextField label="Açıklama" value={caption} onChangeText={setCaption} maxLength={120} />
      <CityPicker value={cityId} onChange={setCityId} />
      {albums.items.length > 0 && (
        <View style={styles.group}>
          <Text style={styles.label}>Albüm</Text>
          <View style={styles.chips}>
            {albums.items.map((album) => (
              <Chip
                key={album.id}
                label={album.name}
                selected={albumId === album.id}
                onPress={() => setAlbumId(albumId === album.id ? null : album.id)}
              />
            ))}
          </View>
        </View>
      )}
      <CustomButton label="Kaydet" onPress={handleSave} loading={saving} />
      <CustomButton label="Fotoğrafı sil" icon="trash-can-outline" variant="danger" onPress={handleDelete} />
    </FormScreen>
  );
}

const useStyles = createStyles((colors) => ({
  image: { width: '100%', aspectRatio: 1, borderRadius: RADIUS.md, backgroundColor: colors.primarySoft },
  group: { gap: SPACING.sm },
  label: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
}));

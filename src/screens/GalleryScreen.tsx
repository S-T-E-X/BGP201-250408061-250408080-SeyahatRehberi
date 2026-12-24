import { useState } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';
import AlbumBar from '../components/AlbumBar';
import CustomButton from '../components/CustomButton';
import PhotoAddButtons from '../components/PhotoAddButtons';
import PhotoThumb from '../components/PhotoThumb';
import StateView from '../components/StateView';
import { SPACING } from '../constants/theme';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import { usePhotoActions } from '../hooks/usePhotoActions';
import type { TabScreenProps } from '../navigation/types';
import { confirmAction, showMessage } from '../utils/confirm';

const COLUMN_COUNT = 3;

export default function GalleryScreen({ navigation }: TabScreenProps<'Gallery'>) {
  const styles = useStyles();
  const { colors } = useTheme();
  const { photos, albums } = useData();
  const { busy, addPhotos } = usePhotoActions();
  const [albumId, setAlbumId] = useState<string | null>(null);

  const reload = async () => {
    await Promise.all([photos.reload(), albums.reload()]);
  };

  const handleDeleteAlbum = async () => {
    if (!albumId) return;
    if (!(await confirmAction('Albüm silinsin mi?', 'İçindeki fotoğraflar silinmez, galeride kalır.', 'Sil'))) return;
    try {
      for (const photo of photos.items.filter((item) => item.albumId === albumId)) {
        await photos.update(photo.id, { albumId: null });
      }
      await albums.remove(albumId);
      setAlbumId(null);
    } catch {
      showMessage('Albüm silinemedi', 'Bağlantını kontrol edip tekrar dene.');
    }
  };

  const error = photos.error ?? albums.error;
  if (error) return <StateView icon="cloud-off-outline" title={error} actionLabel="Tekrar dene" onAction={reload} />;
  if (photos.loading && photos.items.length === 0) return <StateView loading title="Fotoğrafların yükleniyor" />;

  return (
    <FlatList
      data={photos.items.filter((photo) => albumId === null || photo.albumId === albumId)}
      keyExtractor={(photo) => photo.id}
      numColumns={COLUMN_COUNT}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.list}
      columnWrapperStyle={styles.row}
      refreshControl={<RefreshControl refreshing={photos.loading} onRefresh={reload} tintColor={colors.primary} />}
      renderItem={({ item }) => (
        <PhotoThumb
          photo={item}
          style={styles.photo}
          onPress={() => navigation.navigate('PhotoDetail', { photoId: item.id })}
        />
      )}
      ListHeaderComponent={
        <View style={styles.header}>
          <AlbumBar value={albumId} onChange={setAlbumId} />
          <PhotoAddButtons busy={busy} onAdd={(source) => addPhotos(source, { cityId: null, albumId })} />
          {albumId && <CustomButton label="Bu albümü sil" variant="danger" onPress={handleDeleteAlbum} />}
        </View>
      }
      ListEmptyComponent={
        <StateView
          icon="image-off-outline"
          title={albumId ? 'Bu albüm boş' : 'Henüz fotoğraf yok'}
          message="Yukarıdaki düğmelerle gezi fotoğraflarını ekle."
        />
      }
    />
  );
}

const useStyles = createStyles(() => ({
  list: { flexGrow: 1, padding: SPACING.lg, gap: SPACING.sm },
  row: { gap: SPACING.sm },
  header: { gap: SPACING.md, marginBottom: SPACING.sm },
  // Son satırdaki tek fotoğrafın tüm satıra yayılmasını önler
  photo: { flex: 1, maxWidth: '32%' },
}));

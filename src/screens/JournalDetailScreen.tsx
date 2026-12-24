import { useState } from 'react';
import { Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import FormScreen from '../components/FormScreen';
import PhotoThumb from '../components/PhotoThumb';
import StateView from '../components/StateView';
import { getCity } from '../constants/cities';
import { FONT_SIZE, FONT_WEIGHT, SPACING } from '../constants/theme';
import { useData } from '../context/DataContext';
import { createStyles } from '../hooks/createStyles';
import type { RootScreenProps } from '../navigation/types';
import { confirmAction, showMessage } from '../utils/confirm';
import { formatDate } from '../utils/date';

export default function JournalDetailScreen({ navigation, route }: RootScreenProps<'JournalDetail'>) {
  const styles = useStyles();
  const { journal, photos } = useData();
  const [deleting, setDeleting] = useState(false);
  const entry = journal.items.find((item) => item.id === route.params.entryId);
  if (!entry) return <StateView icon="notebook-remove-outline" title="Not bulunamadı" />;

  const handleDelete = async () => {
    if (!(await confirmAction('Not silinsin mi?', 'Not kalıcı olarak silinecek. Fotoğrafların galeride kalır.', 'Sil'))) return;
    setDeleting(true);
    try {
      await journal.remove(entry.id);
      navigation.goBack();
    } catch {
      showMessage('Not silinemedi', 'Bağlantını kontrol edip tekrar dene.');
      setDeleting(false);
    }
  };

  const cityName = getCity(entry.cityId)?.name;
  return (
    <FormScreen>
      <View style={styles.header}>
        <Text style={styles.meta}>{[formatDate(entry.date), cityName].filter(Boolean).join(' · ')}</Text>
        <Text style={styles.title}>{entry.title}</Text>
      </View>
      <Text style={styles.text}>{entry.text}</Text>
      <View style={styles.photos}>
        {photos.items
          .filter((photo) => entry.photoIds.includes(photo.id))
          .map((photo) => (
            <PhotoThumb
              key={photo.id}
              photo={photo}
              style={styles.photo}
              onPress={() => navigation.navigate('PhotoDetail', { photoId: photo.id })}
            />
          ))}
      </View>
      <CustomButton
        label="Düzenle"
        icon="pencil-outline"
        variant="secondary"
        onPress={() => navigation.navigate('JournalForm', { entryId: entry.id })}
      />
      <CustomButton label="Sil" icon="trash-can-outline" variant="danger" onPress={handleDelete} loading={deleting} />
    </FormScreen>
  );
}

const useStyles = createStyles((colors) => ({
  header: { gap: SPACING.xs },
  meta: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, color: colors.primary },
  title: { fontSize: FONT_SIZE.xxl, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  text: { fontSize: FONT_SIZE.md, lineHeight: FONT_SIZE.md * 1.6, color: colors.text },
  photos: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  photo: { width: '48%' },
}));

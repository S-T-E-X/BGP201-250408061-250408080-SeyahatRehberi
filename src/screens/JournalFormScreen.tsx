import { useRef, useState } from 'react';
import { type TextInputInstance, View } from 'react-native';
import CityPicker from '../components/CityPicker';
import CustomButton from '../components/CustomButton';
import DateField from '../components/DateField';
import FormScreen from '../components/FormScreen';
import PhotoAddButtons from '../components/PhotoAddButtons';
import PhotoThumb from '../components/PhotoThumb';
import TextField from '../components/TextField';
import { SPACING } from '../constants/theme';
import { useData } from '../context/DataContext';
import { createStyles } from '../hooks/createStyles';
import { usePhotoActions, type PhotoSource } from '../hooks/usePhotoActions';
import type { RootScreenProps } from '../navigation/types';
import { confirmAction, showMessage } from '../utils/confirm';
import { toIsoDate } from '../utils/date';
import { createId } from '../utils/text';
import { validateJournalText, validateTitle } from '../utils/validation';

export default function JournalFormScreen({ navigation, route }: RootScreenProps<'JournalForm'>) {
  const styles = useStyles();
  const { journal, photos } = useData();
  const { busy, addPhotos } = usePhotoActions();
  const textRef = useRef<TextInputInstance>(null);
  const existing = journal.items.find((entry) => entry.id === route.params?.entryId);

  const [entryId] = useState(() => existing?.id ?? createId());
  const [title, setTitle] = useState(existing?.title ?? '');
  const [text, setText] = useState(existing?.text ?? '');
  const [date, setDate] = useState(existing?.date ?? toIsoDate(new Date()));
  const [cityId, setCityId] = useState<string | null>(existing?.cityId ?? route.params?.cityId ?? null);
  const [photoIds, setPhotoIds] = useState<string[]>(existing?.photoIds ?? []);
  const [errors, setErrors] = useState<{ title?: string | null; text?: string | null }>({});
  const [saving, setSaving] = useState(false);

  const handleAddPhotos = async (source: PhotoSource) => {
    const added = await addPhotos(source, { cityId, albumId: null });
    setPhotoIds((ids) => [...ids, ...added.map((photo) => photo.id)]);
  };

  const handleDetach = async (id: string) => {
    if (await confirmAction('Nottan çıkarılsın mı?', 'Fotoğraf galerinde kalmaya devam eder.', 'Çıkar')) {
      setPhotoIds((ids) => ids.filter((old) => old !== id));
    }
  };

  const handleSave = async () => {
    const nextErrors = { title: validateTitle(title), text: validateJournalText(text) };
    setErrors(nextErrors);
    if (nextErrors.title || nextErrors.text) return;
    setSaving(true);
    const values = { title: title.trim(), text: text.trim(), date, cityId, photoIds };
    try {
      if (existing) await journal.update(existing.id, values);
      else await journal.add({ id: entryId, createdAt: Date.now(), ...values });
      navigation.goBack();
    } catch {
      showMessage('Not kaydedilemedi', 'Bağlantını kontrol edip tekrar dene.');
      setSaving(false);
    }
  };

  const attached = photos.items.filter((photo) => photoIds.includes(photo.id));
  return (
    <FormScreen>
      <TextField
        label="Başlık"
        placeholder="Örnek: Galata'da gün batımı"
        value={title}
        onChangeText={setTitle}
        error={errors.title}
        maxLength={80}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => textRef.current?.focus()}
      />
      <TextField ref={textRef} label="Notun" value={text} onChangeText={setText} error={errors.text} multiline />
      <DateField label="Tarih" value={date} onChange={setDate} />
      <CityPicker value={cityId} onChange={setCityId} />
      <PhotoAddButtons busy={busy} onAdd={handleAddPhotos} />
      {attached.length > 0 && (
        <View style={styles.photos}>
          {attached.map((photo) => (
            <PhotoThumb key={photo.id} photo={photo} style={styles.photo} onPress={() => handleDetach(photo.id)} />
          ))}
        </View>
      )}
      <CustomButton
        label={existing ? 'Değişiklikleri kaydet' : 'Notu kaydet'}
        onPress={handleSave}
        loading={saving}
        disabled={busy}
      />
    </FormScreen>
  );
}

const useStyles = createStyles(() => ({
  photos: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  photo: { width: 96 },
}));

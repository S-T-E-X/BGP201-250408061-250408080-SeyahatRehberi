import { useRef, useState } from 'react';
import type { TextInputInstance } from 'react-native';
import CityPicker from '../components/CityPicker';
import CustomButton from '../components/CustomButton';
import DateField from '../components/DateField';
import FormScreen from '../components/FormScreen';
import TextField from '../components/TextField';
import { useData } from '../context/DataContext';
import type { RootScreenProps } from '../navigation/types';
import { showMessage } from '../utils/confirm';
import { toIsoDate } from '../utils/date';
import { createId } from '../utils/text';
import { validateJournalText, validateTitle } from '../utils/validation';

export default function JournalFormScreen({ navigation, route }: RootScreenProps<'JournalForm'>) {
  const { journal } = useData();
  const textRef = useRef<TextInputInstance>(null);
  const existing = journal.items.find((entry) => entry.id === route.params?.entryId);

  const [entryId] = useState(() => existing?.id ?? createId());
  const [title, setTitle] = useState(existing?.title ?? '');
  const [text, setText] = useState(existing?.text ?? '');
  const [date, setDate] = useState(existing?.date ?? toIsoDate(new Date()));
  const [cityId, setCityId] = useState<string | null>(existing?.cityId ?? route.params?.cityId ?? null);
  const [photoIds] = useState<string[]>(existing?.photoIds ?? []);
  const [errors, setErrors] = useState<{ title?: string | null; text?: string | null }>({});
  const [saving, setSaving] = useState(false);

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
      <CustomButton
        label={existing ? 'Değişiklikleri kaydet' : 'Notu kaydet'}
        onPress={handleSave}
        loading={saving}
      />
    </FormScreen>
  );
}

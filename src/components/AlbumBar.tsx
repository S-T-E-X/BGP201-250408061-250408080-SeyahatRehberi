import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SPACING } from '../constants/theme';
import { useData } from '../context/DataContext';
import { createStyles } from '../hooks/createStyles';
import { showMessage } from '../utils/confirm';
import { createId } from '../utils/text';
import { validateName } from '../utils/validation';
import Chip from './Chip';
import CustomButton from './CustomButton';
import TextField from './TextField';

interface AlbumBarProps {
  value: string | null;
  onChange: (albumId: string | null) => void;
}

/** Albüm seçme ve yeni albüm oluşturma bölümü */
export default function AlbumBar({ value, onChange }: AlbumBarProps) {
  const styles = useStyles();
  const { albums } = useData();
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleCreate = async () => {
    const nameError = validateName(name);
    setError(nameError);
    if (nameError) return;
    setSaving(true);
    try {
      const id = createId();
      await albums.add({ id, name: name.trim(), createdAt: Date.now() });
      onChange(id);
      setName('');
      setCreating(false);
    } catch {
      showMessage('Albüm oluşturulamadı', 'Bağlantını kontrol edip tekrar dene.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <Chip label="Tüm fotoğraflar" selected={value === null} onPress={() => onChange(null)} />
        {albums.items.map((album) => (
          <Chip key={album.id} label={album.name} selected={value === album.id} onPress={() => onChange(album.id)} />
        ))}
        <Chip label={creating ? 'Vazgeç' : '+ Yeni albüm'} selected={false} onPress={() => setCreating(!creating)} />
      </ScrollView>
      {creating && (
        <View style={styles.form}>
          <TextField
            label="Albüm adı"
            placeholder="Örnek: Kapadokya 2026"
            value={name}
            onChangeText={setName}
            error={error}
            maxLength={40}
            returnKeyType="done"
            onSubmitEditing={handleCreate}
          />
          <CustomButton label="Albümü oluştur" onPress={handleCreate} loading={saving} />
        </View>
      )}
    </View>
  );
}

const useStyles = createStyles(() => ({
  container: { gap: SPACING.md },
  row: { gap: SPACING.sm },
  form: { gap: SPACING.sm },
}));

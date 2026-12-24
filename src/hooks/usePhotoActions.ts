import { useCallback, useState } from 'react';
import { Linking } from 'react-native';
import { useData } from '../context/DataContext';
import { deletePhotoFile, pickFromLibrary, storePhotoFile, takePhoto } from '../services/media';
import type { Photo } from '../types';
import { confirmAction, showMessage } from '../utils/confirm';
import { createId } from '../utils/text';

export type PhotoSource = 'camera' | 'library';

/** Fotoğraf ekleme ve silme: izin, dosya ve veritabanı adımlarını birlikte yürütür */
export function usePhotoActions() {
  const { photos, journal } = useData();
  const [busy, setBusy] = useState(false);

  const addPhotos = useCallback(
    async (source: PhotoSource, details: { cityId: string | null; albumId: string | null }): Promise<Photo[]> => {
      setBusy(true);
      const added: Photo[] = [];
      try {
        const result = source === 'camera' ? await takePhoto() : await pickFromLibrary();
        if (result.status === 'denied') {
          if (result.canAskAgain) {
            showMessage('Kamera izni gerekli', 'Fotoğraf çekmek için izin vermelisin. İstersen galeriden de ekleyebilirsin.');
          } else if (await confirmAction('Kamera izni kapalı', 'İzni telefon ayarlarından açabilirsin.', 'Ayarları aç')) {
            await Linking.openSettings();
          }
          return added;
        }
        if (result.status === 'cancelled') return added;
        for (const uri of result.uris) {
          const file = await storePhotoFile(uri);
          const photo: Photo = { id: createId(), file, caption: '', createdAt: Date.now(), ...details };
          await photos.add(photo);
          added.push(photo);
        }
      } catch {
        showMessage('Fotoğraf eklenemedi', 'Bağlantını kontrol edip tekrar dene.');
      } finally {
        setBusy(false);
      }
      return added;
    },
    [photos],
  );

  const removePhoto = useCallback(
    async (photo: Photo) => {
      // Fotoğrafı kullanan günlük kayıtlarından da çıkarılır
      const linked = journal.items.filter((entry) => entry.photoIds.includes(photo.id));
      for (const entry of linked) {
        await journal.update(entry.id, { photoIds: entry.photoIds.filter((id) => id !== photo.id) });
      }
      await photos.remove(photo.id);
      deletePhotoFile(photo.file);
    },
    [photos, journal],
  );

  return { busy, addPhotos, removePhoto };
}

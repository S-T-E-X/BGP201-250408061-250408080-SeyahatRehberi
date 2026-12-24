import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';
import { createId } from '../utils/text';

const PHOTO_FOLDER = 'photos';
const PICKER_OPTIONS: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.6 };

export type PickResult =
  | { status: 'picked'; uris: string[] }
  | { status: 'cancelled' }
  | { status: 'denied'; canAskAgain: boolean };

function toPickResult(result: ImagePicker.ImagePickerResult): PickResult {
  if (result.canceled) return { status: 'cancelled' };
  return { status: 'picked', uris: result.assets.map((asset) => asset.uri) };
}

export async function pickFromLibrary(): Promise<PickResult> {
  // Sistem fotoğraf seçicisi yalnızca seçilen fotoğrafları verir, ek izin gerekmez
  return toPickResult(
    await ImagePicker.launchImageLibraryAsync({ ...PICKER_OPTIONS, allowsMultipleSelection: true, selectionLimit: 10 }),
  );
}

export async function takePhoto(): Promise<PickResult> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) return { status: 'denied', canAskAgain: permission.canAskAgain };
  return toPickResult(await ImagePicker.launchCameraAsync(PICKER_OPTIONS));
}

/** Geçici fotoğrafı uygulamanın kalıcı klasörüne kopyalar ve dosya adını döner */
export async function storePhotoFile(uri: string): Promise<string> {
  if (Platform.OS === 'web') return uri;
  const folder = new Directory(Paths.document, PHOTO_FOLDER);
  if (!folder.exists) folder.create({ intermediates: true });
  const name = `${createId()}.jpg`;
  await new File(uri).copy(new File(folder, name));
  return name;
}

/** Klasör yolu güncellemelerde değişebildiği için tam yol her seferinde hesaplanır */
export function photoUri(file: string): string {
  if (Platform.OS === 'web') return file;
  return new File(Paths.document, PHOTO_FOLDER, file).uri;
}

export function deletePhotoFile(file: string): void {
  if (Platform.OS === 'web') return;
  const target = new File(Paths.document, PHOTO_FOLDER, file);
  if (target.exists) target.delete();
}

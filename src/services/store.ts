import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Album, JournalEntry, Photo, Trip } from '../types';

export interface StoredItem {
  id: string;
  createdAt: number;
}

/** Bir koleksiyon için ekleme, listeleme, güncelleme ve silme işlemleri */
export interface Store<T extends StoredItem> {
  list: (uid: string) => Promise<T[]>;
  add: (uid: string, item: T) => Promise<void>;
  update: (uid: string, id: string, changes: Partial<T>) => Promise<void>;
  remove: (uid: string, id: string) => Promise<void>;
}

const newestFirst = (a: StoredItem, b: StoredItem) => b.createdAt - a.createdAt;

/** Veriler yalnızca cihazda, AsyncStorage'da tutulur */
export function createLocalStore<T extends StoredItem>(name: string): Store<T> {
  const keyOf = (uid: string) => `${name}-${uid}`;
  const read = async (uid: string): Promise<T[]> => {
    const raw = await AsyncStorage.getItem(keyOf(uid));
    return raw ? (JSON.parse(raw) as T[]) : [];
  };
  // Art arda gelen yazmalar birbirini ezmesin diye sıraya alınır
  let queue: Promise<void> = Promise.resolve();
  const change = (uid: string, edit: (list: T[]) => T[]): Promise<void> => {
    const task = queue.then(async () => {
      await AsyncStorage.setItem(keyOf(uid), JSON.stringify(edit(await read(uid))));
    });
    queue = task.catch(() => undefined);
    return task;
  };
  return {
    list: async (uid) => (await read(uid)).sort(newestFirst),
    add: (uid, item) => change(uid, (list) => [item, ...list.filter((old) => old.id !== item.id)]),
    update: (uid, id, changes) =>
      change(uid, (list) => list.map((old) => (old.id === id ? { ...old, ...changes } : old))),
    remove: (uid, id) => change(uid, (list) => list.filter((old) => old.id !== id)),
  };
}

export const tripStore = createLocalStore<Trip>('trips');
export const journalStore = createLocalStore<JournalEntry>('journal');
export const albumStore = createLocalStore<Album>('albums');
export const photoStore = createLocalStore<Photo>('photos');

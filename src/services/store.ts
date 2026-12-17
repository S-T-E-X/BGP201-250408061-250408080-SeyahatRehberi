import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, deleteDoc, doc, getDocs, setDoc, updateDoc, type DocumentData, type UpdateData } from 'firebase/firestore';
import type { Album, JournalEntry, Photo, Trip } from '../types';
import { firebase } from './firebase';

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

const TIMEOUT_MS = 12000;

/** Firestore çevrimdışıyken yazma işlemi hiç bitmediği için süre sınırı konur */
export function withTimeout<T>(task: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const limit = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('Sunucuya ulaşılamadı. Bağlantını kontrol et.')), TIMEOUT_MS);
  });
  return Promise.race([task, limit]).finally(() => clearTimeout(timer));
}

const newestFirst = (a: StoredItem, b: StoredItem) => b.createdAt - a.createdAt;

/** Veriler Firestore'da users/{uid}/{name} altında tutulur */
function createFirestoreStore<T extends StoredItem>(name: string): Store<T> {
  const items = (uid: string) => {
    if (!firebase) throw new Error('Firebase ayarlı değil.');
    return collection(firebase.db, 'users', uid, name);
  };
  return {
    list: async (uid) => {
      const snapshot = await withTimeout(getDocs(items(uid)));
      return snapshot.docs.map((item) => item.data() as T).sort(newestFirst);
    },
    add: (uid, item) => withTimeout(setDoc(doc(items(uid), item.id), { ...item })),
    update: (uid, id, changes) => withTimeout(updateDoc(doc(items(uid), id), { ...changes } as UpdateData<DocumentData>)),
    remove: (uid, id) => withTimeout(deleteDoc(doc(items(uid), id))),
  };
}

/** Demo modu: veriler yalnızca cihazda, AsyncStorage'da tutulur */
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

function createStore<T extends StoredItem>(name: string): Store<T> {
  return firebase ? createFirestoreStore<T>(name) : createLocalStore<T>(name);
}

export const tripStore = createStore<Trip>('trips');
export const journalStore = createStore<JournalEntry>('journal');
export const albumStore = createStore<Album>('albums');
export const photoStore = createStore<Photo>('photos');

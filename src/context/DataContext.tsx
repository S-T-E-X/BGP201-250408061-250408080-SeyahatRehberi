import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useCollection, type CollectionState } from '../hooks/useCollection';
import { albumStore, journalStore, photoStore, tripStore } from '../services/store';
import type { Album, JournalEntry, Photo, Trip } from '../types';

interface DataContextValue {
  trips: CollectionState<Trip>;
  journal: CollectionState<JournalEntry>;
  albums: CollectionState<Album>;
  photos: CollectionState<Photo>;
}

const DataContext = createContext<DataContextValue | null>(null);

/** Kullanıcının plan, günlük ve fotoğraflarını tüm ekranlarla paylaşır */
export function DataProvider({ uid, children }: { uid: string; children: ReactNode }) {
  const trips = useCollection(tripStore, uid);
  const journal = useCollection(journalStore, uid);
  const albums = useCollection(albumStore, uid);
  const photos = useCollection(photoStore, uid);
  const value = useMemo(() => ({ trips, journal, albums, photos }), [trips, journal, albums, photos]);
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextValue {
  const value = useContext(DataContext);
  if (!value) throw new Error('useData, DataProvider içinde kullanılmalı.');
  return value;
}

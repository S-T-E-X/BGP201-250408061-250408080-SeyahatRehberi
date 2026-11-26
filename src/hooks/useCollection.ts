import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Store, StoredItem } from '../services/store';

export interface CollectionState<T extends StoredItem> {
  items: T[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  add: (item: T) => Promise<void>;
  update: (id: string, changes: Partial<T>) => Promise<void>;
  remove: (id: string) => Promise<void>;
}

/** Bir koleksiyonu yükler ve her işlemden sonra ekrandaki listeyi günceller */
export function useCollection<T extends StoredItem>(store: Store<T>, uid: string): CollectionState<T> {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await store.list(uid));
    } catch {
      setError('Veriler yüklenemedi. Bağlantını kontrol edip tekrar dene.');
    } finally {
      setLoading(false);
    }
  }, [store, uid]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return useMemo(
    () => ({
      items,
      loading,
      error,
      reload,
      add: async (item) => {
        await store.add(uid, item);
        setItems((list) => [item, ...list.filter((old) => old.id !== item.id)]);
      },
      update: async (id, changes) => {
        await store.update(uid, id, changes);
        setItems((list) => list.map((old) => (old.id === id ? { ...old, ...changes } : old)));
      },
      remove: async (id) => {
        await store.remove(uid, id);
        setItems((list) => list.filter((old) => old.id !== id));
      },
    }),
    [items, loading, error, reload, store, uid],
  );
}

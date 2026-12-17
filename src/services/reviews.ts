import { collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore';
import type { Review } from '../types';
import { firebase } from './firebase';
import { createLocalStore, withTimeout } from './store';

// Yorumlar tüm kullanıcılara görünür; Firestore'da ortak "reviews" koleksiyonunda tutulur
const COLLECTION = 'reviews';
const localStore = createLocalStore<Review>(COLLECTION);
const LOCAL_OWNER = 'device';

/** Her kullanıcı bir yere tek yorum yazabilir */
export function reviewId(uid: string, placeId: string): string {
  return `${uid}_${placeId}`;
}

export async function listReviews(placeId: string): Promise<Review[]> {
  if (!firebase) return (await localStore.list(LOCAL_OWNER)).filter((review) => review.placeId === placeId);
  const snapshot = await withTimeout(
    getDocs(query(collection(firebase.db, COLLECTION), where('placeId', '==', placeId))),
  );
  return snapshot.docs.map((item) => item.data() as Review).sort((a, b) => b.createdAt - a.createdAt);
}

export async function saveReview(review: Review): Promise<void> {
  if (!firebase) return localStore.add(LOCAL_OWNER, review);
  await withTimeout(setDoc(doc(firebase.db, COLLECTION, review.id), { ...review }));
}

export async function deleteReview(id: string): Promise<void> {
  if (!firebase) return localStore.remove(LOCAL_OWNER, id);
  await withTimeout(deleteDoc(doc(firebase.db, COLLECTION, id)));
}

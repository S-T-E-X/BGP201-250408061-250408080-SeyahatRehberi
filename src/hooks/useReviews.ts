import { useCallback, useEffect, useState } from 'react';
import { deleteReview, listReviews, saveReview } from '../services/reviews';
import type { Review } from '../types';

export function useReviews(placeId: string) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setReviews(await listReviews(placeId));
    } catch {
      setError('Yorumlar yüklenemedi.');
    } finally {
      setLoading(false);
    }
  }, [placeId]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const save = async (review: Review) => {
    await saveReview(review);
    setReviews((list) => [review, ...list.filter((old) => old.id !== review.id)]);
  };
  const remove = async (id: string) => {
    await deleteReview(id);
    setReviews((list) => list.filter((old) => old.id !== id));
  };

  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : null;
  return { reviews, average, loading, error, reload, save, remove };
}

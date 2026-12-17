import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { createStyles } from '../hooks/createStyles';
import { useReviews } from '../hooks/useReviews';
import { reviewId } from '../services/reviews';
import { confirmAction, showMessage } from '../utils/confirm';
import CustomButton from './CustomButton';
import StarRating from './StarRating';
import StateView from './StateView';
import TextField from './TextField';

const MAX_COMMENT_LENGTH = 500;

/** Bir yere puan verme, yorum yazma ve yorumları listeleme bölümü */
export default function ReviewSection({ placeId }: { placeId: string }) {
  const styles = useStyles();
  const { user } = useAuth();
  const { reviews, average, loading, error, reload, save, remove } = useReviews(placeId);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [ratingError, setRatingError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const uid = user?.uid ?? '';
  const mine = reviews.find((review) => review.uid === uid);

  useEffect(() => {
    setRating(mine?.rating ?? 0);
    setComment(mine?.comment ?? '');
  }, [mine]);

  const handleSave = async () => {
    if (!user) return;
    if (rating === 0) {
      setRatingError('Önce yıldızlara dokunup puan ver.');
      return;
    }
    setSaving(true);
    try {
      await save({
        id: reviewId(user.uid, placeId),
        placeId,
        uid: user.uid,
        userName: user.name,
        rating,
        comment: comment.trim(),
        createdAt: Date.now(),
      });
    } catch {
      showMessage('Yorum kaydedilemedi', 'Bağlantını kontrol edip tekrar dene.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!mine || !(await confirmAction('Yorum silinsin mi?', 'Puanın ve yorumun kaldırılacak.', 'Sil'))) return;
    try {
      await remove(mine.id);
    } catch {
      showMessage('Yorum silinemedi', 'Bağlantını kontrol edip tekrar dene.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Puanlar ve yorumlar</Text>
      {average !== null && (
        <Text style={styles.average}>
          {average.toFixed(1).replace('.', ',')} / 5 · {reviews.length} yorum
        </Text>
      )}

      <View style={styles.card}>
        <Text style={styles.name}>{mine ? 'Senin puanın' : 'Burayı gezdin mi? Puan ver'}</Text>
        <StarRating
          rating={rating}
          onChange={(value) => {
            setRating(value);
            setRatingError(null);
          }}
        />
        {ratingError ? <Text style={styles.error}>{ratingError}</Text> : null}
        <TextField
          label="Yorumun (isteğe bağlı)"
          value={comment}
          onChangeText={setComment}
          maxLength={MAX_COMMENT_LENGTH}
          multiline
          style={styles.comment}
        />
        <CustomButton label={mine ? 'Yorumu güncelle' : 'Yorumu kaydet'} onPress={handleSave} loading={saving} />
        {mine && <CustomButton label="Yorumu sil" variant="danger" onPress={handleDelete} />}
      </View>

      {loading && <StateView loading title="Yorumlar yükleniyor" />}
      {error && <StateView icon="cloud-off-outline" title={error} actionLabel="Tekrar dene" onAction={reload} />}
      {reviews
        .filter((review) => review.uid !== uid)
        .map((review) => (
          <View key={review.id} style={styles.card}>
            <Text style={styles.name}>{review.userName}</Text>
            <StarRating rating={review.rating} />
            {review.comment ? <Text style={styles.text}>{review.comment}</Text> : null}
          </View>
        ))}
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  container: { gap: SPACING.md },
  heading: { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  average: { fontSize: FONT_SIZE.md, color: colors.muted },
  card: {
    gap: SPACING.sm,
    padding: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  name: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.medium, color: colors.text },
  text: { fontSize: FONT_SIZE.md, color: colors.text },
  comment: { minHeight: 80 },
  error: { fontSize: FONT_SIZE.sm, color: colors.danger },
}));

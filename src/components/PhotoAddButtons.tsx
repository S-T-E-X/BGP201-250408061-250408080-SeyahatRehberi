import { View } from 'react-native';
import { SPACING } from '../constants/theme';
import { createStyles } from '../hooks/createStyles';
import type { PhotoSource } from '../hooks/usePhotoActions';
import CustomButton from './CustomButton';

interface PhotoAddButtonsProps {
  busy: boolean;
  onAdd: (source: PhotoSource) => void;
}

export default function PhotoAddButtons({ busy, onAdd }: PhotoAddButtonsProps) {
  const styles = useStyles();
  return (
    <View style={styles.row}>
      <View style={styles.item}>
        <CustomButton label="Fotoğraf çek" icon="camera-outline" variant="secondary" disabled={busy} onPress={() => onAdd('camera')} />
      </View>
      <View style={styles.item}>
        <CustomButton label="Galeriden seç" icon="image-plus" variant="secondary" disabled={busy} onPress={() => onAdd('library')} />
      </View>
    </View>
  );
}

const useStyles = createStyles(() => ({
  row: { flexDirection: 'row', gap: SPACING.sm },
  item: { flex: 1 },
}));

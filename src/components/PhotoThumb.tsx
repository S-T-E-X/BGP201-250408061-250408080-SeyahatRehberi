import { Image } from 'expo-image';
import { Pressable, type StyleProp, type ViewStyle } from 'react-native';
import { RADIUS } from '../constants/theme';
import { createStyles } from '../hooks/createStyles';
import { photoUri } from '../services/media';
import type { Photo } from '../types';

interface PhotoThumbProps {
  photo: Photo;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

export default function PhotoThumb({ photo, onPress, style }: PhotoThumbProps) {
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="imagebutton"
      accessibilityLabel={photo.caption || 'Gezi fotoğrafı'}
      onPress={onPress}
      style={[styles.box, style]}
    >
      <Image source={{ uri: photoUri(photo.file) }} style={styles.image} contentFit="cover" />
    </Pressable>
  );
}

const useStyles = createStyles((colors) => ({
  box: { aspectRatio: 1, borderRadius: RADIUS.sm, overflow: 'hidden', backgroundColor: colors.primarySoft },
  image: { width: '100%', height: '100%' },
}));

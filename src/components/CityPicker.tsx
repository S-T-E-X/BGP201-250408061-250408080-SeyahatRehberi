import { ScrollView, Text, View } from 'react-native';
import { CITIES } from '../constants/cities';
import { FONT_SIZE, FONT_WEIGHT, SPACING } from '../constants/theme';
import { createStyles } from '../hooks/createStyles';
import Chip from './Chip';

interface CityPickerProps {
  value: string | null;
  onChange: (cityId: string | null) => void;
}

export default function CityPicker({ value, onChange }: CityPickerProps) {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Şehir (isteğe bağlı)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {CITIES.map((city) => (
          <Chip
            key={city.id}
            label={city.name}
            selected={city.id === value}
            onPress={() => onChange(city.id === value ? null : city.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const useStyles = createStyles((colors) => ({
  container: { gap: SPACING.sm },
  label: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, color: colors.text },
  row: { gap: SPACING.sm },
}));

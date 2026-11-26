import { FlatList, RefreshControl } from 'react-native';
import StateView from '../components/StateView';
import TripCard from '../components/TripCard';
import { SPACING } from '../constants/theme';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import type { TabScreenProps } from '../navigation/types';

export default function TripsScreen({ navigation }: TabScreenProps<'Trips'>) {
  const styles = useStyles();
  const { colors } = useTheme();
  const { trips } = useData();

  if (trips.error) {
    return <StateView icon="cloud-off-outline" title={trips.error} actionLabel="Tekrar dene" onAction={trips.reload} />;
  }
  if (trips.loading && trips.items.length === 0) return <StateView loading title="Planların yükleniyor" />;
  return (
    <FlatList
      data={trips.items}
      keyExtractor={(trip) => trip.id}
      contentContainerStyle={styles.list}
      refreshControl={<RefreshControl refreshing={trips.loading} onRefresh={trips.reload} tintColor={colors.primary} />}
      renderItem={({ item }) => (
        <TripCard trip={item} onPress={() => navigation.navigate('PlanDetail', { tripId: item.id })} />
      )}
      ListEmptyComponent={
        <StateView
          icon="calendar-blank-outline"
          title="Henüz planın yok"
          message="Bir şehir seç, gezmek istediğin yerleri işaretle; planını biz çıkaralım."
          actionLabel="Şehirlere bak"
          onAction={() => navigation.navigate('Home')}
        />
      }
    />
  );
}

const useStyles = createStyles(() => ({
  list: { flexGrow: 1, padding: SPACING.lg, gap: SPACING.md },
}));

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { IconName } from '../constants/weather';
import GalleryScreen from '../screens/GalleryScreen';
import HomeScreen from '../screens/HomeScreen';
import JournalScreen from '../screens/JournalScreen';
import ProfileScreen from '../screens/ProfileScreen';
import TripsScreen from '../screens/TripsScreen';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS: Record<keyof TabParamList, IconName> = {
  Home: 'compass-outline',
  Trips: 'calendar-check-outline',
  Journal: 'notebook-outline',
  Gallery: 'image-multiple-outline',
  Profile: 'account-outline',
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name={TAB_ICONS[route.name]} color={color} size={size} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Keşfet' }} />
      <Tab.Screen name="Trips" component={TripsScreen} options={{ title: 'Planlarım' }} />
      <Tab.Screen name="Journal" component={JournalScreen} options={{ title: 'Günlük' }} />
      <Tab.Screen name="Gallery" component={GalleryScreen} options={{ title: 'Galeri' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
    </Tab.Navigator>
  );
}

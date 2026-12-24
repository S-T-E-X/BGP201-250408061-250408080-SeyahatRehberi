import { DarkTheme, DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useMemo } from 'react';
import StateView from '../components/StateView';
import { useAuth } from '../context/AuthContext';
import { DataProvider } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import CityDetailScreen from '../screens/CityDetailScreen';
import JournalDetailScreen from '../screens/JournalDetailScreen';
import JournalFormScreen from '../screens/JournalFormScreen';
import LoginScreen from '../screens/LoginScreen';
import PhotoDetailScreen from '../screens/PhotoDetailScreen';
import PlaceDetailScreen from '../screens/PlaceDetailScreen';
import PlanCreateScreen from '../screens/PlanCreateScreen';
import PlanDetailScreen from '../screens/PlanDetailScreen';
import RegisterScreen from '../screens/RegisterScreen';
import TabNavigator from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

function AuthStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Hesap oluştur' }} />
    </Stack.Navigator>
  );
}

function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerBackButtonDisplayMode: 'minimal' }}>
      <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="CityDetail" component={CityDetailScreen} options={{ title: 'Şehir' }} />
      <Stack.Screen name="PlaceDetail" component={PlaceDetailScreen} options={{ title: 'Yer' }} />
      <Stack.Screen name="PlanCreate" component={PlanCreateScreen} options={{ title: 'Plan oluştur' }} />
      <Stack.Screen name="PlanDetail" component={PlanDetailScreen} options={{ title: 'Gezi planı' }} />
      <Stack.Screen name="JournalForm" component={JournalFormScreen} options={{ title: 'Günlük notu' }} />
      <Stack.Screen name="JournalDetail" component={JournalDetailScreen} options={{ title: 'Günlük' }} />
      <Stack.Screen name="PhotoDetail" component={PhotoDetailScreen} options={{ title: 'Fotoğraf' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { user, initializing } = useAuth();
  const { colors, isDark } = useTheme();

  const navigationTheme = useMemo<Theme>(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.card,
        text: colors.text,
        border: colors.border,
      },
    };
  }, [colors, isDark]);

  if (initializing) return <StateView loading title="Uygulama açılıyor" />;
  return (
    <NavigationContainer theme={navigationTheme}>
      {user ? (
        <DataProvider key={user.uid} uid={user.uid}>
          <MainStack />
        </DataProvider>
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
}

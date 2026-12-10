import { DarkTheme, DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useMemo } from 'react';
import { DataProvider } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import CityDetailScreen from '../screens/CityDetailScreen';
import JournalDetailScreen from '../screens/JournalDetailScreen';
import JournalFormScreen from '../screens/JournalFormScreen';
import PlanCreateScreen from '../screens/PlanCreateScreen';
import PlanDetailScreen from '../screens/PlanDetailScreen';
import TabNavigator from './TabNavigator';
import type { RootStackParamList } from './types';

// Giriş sistemi eklenene kadar veriler cihazdaki tek kullanıcıya yazılır
const LOCAL_UID = 'local';

const Stack = createNativeStackNavigator<RootStackParamList>();

function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerBackButtonDisplayMode: 'minimal' }}>
      <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="CityDetail" component={CityDetailScreen} options={{ title: 'Şehir' }} />
      <Stack.Screen name="PlanCreate" component={PlanCreateScreen} options={{ title: 'Plan oluştur' }} />
      <Stack.Screen name="PlanDetail" component={PlanDetailScreen} options={{ title: 'Gezi planı' }} />
      <Stack.Screen name="JournalForm" component={JournalFormScreen} options={{ title: 'Günlük notu' }} />
      <Stack.Screen name="JournalDetail" component={JournalDetailScreen} options={{ title: 'Günlük' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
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

  return (
    <NavigationContainer theme={navigationTheme}>
      <DataProvider uid={LOCAL_UID}>
        <MainStack />
      </DataProvider>
    </NavigationContainer>
  );
}

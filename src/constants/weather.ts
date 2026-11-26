import type { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

interface WeatherInfo {
  label: string;
  icon: IconName;
}

/** WMO hava durumu kodunu Türkçe metne ve ikona çevirir */
export function weatherInfo(code: number): WeatherInfo {
  if (code === 0) return { label: 'Açık', icon: 'weather-sunny' };
  if (code <= 2) return { label: 'Parçalı bulutlu', icon: 'weather-partly-cloudy' };
  if (code === 3) return { label: 'Bulutlu', icon: 'weather-cloudy' };
  if (code <= 48) return { label: 'Sisli', icon: 'weather-fog' };
  if (code <= 67) return { label: 'Yağmurlu', icon: 'weather-rainy' };
  if (code <= 77) return { label: 'Karlı', icon: 'weather-snowy' };
  if (code <= 82) return { label: 'Sağanak', icon: 'weather-pouring' };
  if (code <= 86) return { label: 'Kar sağanağı', icon: 'weather-snowy-heavy' };
  return { label: 'Fırtına', icon: 'weather-lightning-rainy' };
}

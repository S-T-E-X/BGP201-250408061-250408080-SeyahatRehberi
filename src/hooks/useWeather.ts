import { useCallback, useEffect, useState } from 'react';
import { fetchWeather } from '../services/api';
import type { City, WeatherReport } from '../types';

interface WeatherState {
  weather: WeatherReport | null;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

export function useWeather(city: City | undefined): WeatherState {
  const [weather, setWeather] = useState<WeatherReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!city) return;
    setLoading(true);
    setError(null);
    try {
      setWeather(await fetchWeather(city.latitude, city.longitude));
    } catch {
      setError('Hava durumu alınamadı.');
    } finally {
      setLoading(false);
    }
  }, [city]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { weather, loading, error, reload };
}

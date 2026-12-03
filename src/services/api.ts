import type { OpenMeteoResponse, WeatherReport } from '../types';

const API_URL = 'https://api.open-meteo.com/v1/forecast';
const FORECAST_DAYS = 16;
const TIMEOUT_MS = 10000;

/** Open-Meteo hava durumu API'sinden güncel durum ve 16 günlük tahmin çeker */
export async function fetchWeather(latitude: number, longitude: number): Promise<WeatherReport> {
  const url =
    `${API_URL}?latitude=${latitude}&longitude=${longitude}` +
    '&current=temperature_2m,weather_code' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min' +
    `&timezone=auto&forecast_days=${FORECAST_DAYS}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`Hava durumu alınamadı (${response.status}).`);
    const data = (await response.json()) as OpenMeteoResponse;
    return {
      currentTemp: Math.round(data.current.temperature_2m),
      currentCode: data.current.weather_code,
      daily: data.daily.time.map((date, i) => ({
        date,
        code: data.daily.weather_code[i],
        max: Math.round(data.daily.temperature_2m_max[i]),
        min: Math.round(data.daily.temperature_2m_min[i]),
      })),
    };
  } finally {
    clearTimeout(timer);
  }
}

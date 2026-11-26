// Uygulamadaki veri modelleri

export type PlaceCategory = 'sight' | 'museum' | 'food';
export type MealSlot = 'breakfast' | 'lunch' | 'snack' | 'dinner';

export interface Place {
  id: string;
  category: PlaceCategory;
  name: string;
  latitude: number;
  longitude: number;
  /** Ortalama ziyaret süresi (dakika) */
  durationMin: number;
  description: string;
  /** Planda "ne yapmalı" satırı olarak gösterilir */
  tip: string;
  /** Yalnızca yemek yerlerinde: planda hangi öğüne konabileceği */
  meals?: MealSlot[];
}

export interface City {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  description: string;
  places: Place[];
}

export interface PlaceImage {
  uri: string;
  credit: string;
}

export interface PlanItem {
  /** Gün içinde benzersiz anahtar */
  key: string;
  time: string;
  endTime: string;
  title: string;
  note: string;
  /** Mola gibi satırlarda yer bilgisi olmaz */
  placeId: string | null;
  done: boolean;
}

export interface PlanDay {
  items: PlanItem[];
}

export interface Trip {
  id: string;
  cityId: string;
  title: string;
  /** YYYY-AA-GG */
  startDate: string;
  days: PlanDay[];
  /** Süreye sığmayan yerler */
  unscheduledIds: string[];
  createdAt: number;
}

export interface JournalEntry {
  id: string;
  title: string;
  text: string;
  cityId: string | null;
  date: string;
  photoIds: string[];
  createdAt: number;
}

export interface Album {
  id: string;
  name: string;
  createdAt: number;
}

export interface Photo {
  id: string;
  /** Cihazda saklanan dosyanın adı (web'de veri adresi) */
  file: string;
  caption: string;
  cityId: string | null;
  albumId: string | null;
  createdAt: number;
}

export interface Review {
  id: string;
  placeId: string;
  uid: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: number;
}

export interface AppUser {
  uid: string;
  name: string;
  email: string;
}

export interface DailyWeather {
  date: string;
  code: number;
  max: number;
  min: number;
}

export interface WeatherReport {
  currentTemp: number;
  currentCode: number;
  daily: DailyWeather[];
}

/** Open-Meteo API yanıtının kullanılan bölümü */
export interface OpenMeteoResponse {
  current: { temperature_2m: number; weather_code: number };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}

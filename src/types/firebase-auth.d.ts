import type { Persistence, ReactNativeAsyncStorage } from 'firebase/auth';

// Fonksiyon React Native paketinde var ama genel tip dosyasında tanımlı değil
declare module 'firebase/auth' {
  export function getReactNativePersistence(storage: ReactNativeAsyncStorage): Persistence;
}

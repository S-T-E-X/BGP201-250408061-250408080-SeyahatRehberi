interface Point {
  latitude: number;
  longitude: number;
}

const EARTH_RADIUS_KM = 6371;

/** İki nokta arasındaki kuş uçuşu mesafe (haversine formülü) */
export function distanceKm(a: Point, b: Point): number {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

/** Tahmini yol süresi: yakın yerler yürüyerek, uzaklar araçla */
export function travelMinutes(a: Point, b: Point): number {
  const roadKm = distanceKm(a, b) * 1.3;
  const minutes = roadKm < 1.5 ? roadKm * 13 : roadKm < 15 ? 12 + roadKm * 2.5 : 20 + roadKm * 1.1;
  return Math.ceil(minutes / 5) * 5;
}

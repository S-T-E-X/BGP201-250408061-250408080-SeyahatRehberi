import type { MealSlot, Place, PlanDay, PlanItem } from '../types';
import { distanceKm, travelMinutes } from './geo';

// Gün planının saat sınırları (gece yarısından itibaren dakika)
const BREAKFAST_AT = 9 * 60;
const VISITS_START = 10 * 60;
const LUNCH_AT = 12 * 60 + 30;
const SNACK_AT = 15 * 60 + 30;
const VISITS_END = 19 * 60;
const DINNER_AT = 19 * 60 + 30;
const LUNCH_BREAK_MIN = 60;
const SLOT_ORDER: MealSlot[] = ['breakfast', 'lunch', 'snack', 'dinner'];

type DayMeals = Partial<Record<MealSlot, Place>>;

export interface PlanResult {
  days: PlanDay[];
  unscheduledIds: string[];
}

export function formatTime(minutes: number): string {
  const hour = Math.floor(minutes / 60) % 24;
  return `${String(hour).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

/** Yerleri birbirine yakın olanlar art arda gelecek şekilde sıralar (en yakın komşu) */
export function orderByDistance(places: Place[]): Place[] {
  const rest = [...places];
  const first = rest.shift();
  if (!first) return [];
  const route = [first];
  while (rest.length > 0) {
    const last = route[route.length - 1];
    rest.sort((a, b) => distanceKm(last, a) - distanceKm(last, b));
    route.push(rest.shift() as Place);
  }
  return route;
}

/** Bir günün saatlerini hesaplar. Gezi bitişi VISITS_END'i aşarsa fits=false döner. */
function buildDay(visits: Place[], meals: DayMeals): { items: PlanItem[]; fits: boolean } {
  const items: PlanItem[] = [];
  let clock = VISITS_START;
  let previous: Place | null = null;
  let fits = true;

  const add = (title: string, note: string, place: Place | null, start: number, duration: number) => {
    items.push({
      key: `${items.length}-${place?.id ?? 'mola'}`,
      time: formatTime(start),
      endTime: formatTime(start + duration),
      title,
      note,
      placeId: place?.id ?? null,
      done: false,
    });
    clock = start + duration;
    if (place) previous = place;
  };

  const goTo = (place: Place, earliest = 0) => {
    const arrival = clock + (previous ? travelMinutes(previous, place) : 0);
    add(place.name, place.tip, place, Math.max(arrival, earliest), place.durationMin);
  };

  if (meals.breakfast) {
    clock = BREAKFAST_AT;
    goTo(meals.breakfast);
    clock = Math.max(clock, VISITS_START);
  }

  let lunchDone = false;
  let snackDone = !meals.snack;
  const eatLunch = () => {
    lunchDone = true;
    if (meals.lunch) goTo(meals.lunch, LUNCH_AT);
    else add('Öğle molası', 'Yakındaki bir yerde yemek ye ve dinlen.', null, Math.max(clock, LUNCH_AT), LUNCH_BREAK_MIN);
  };
  const eatSnack = () => {
    snackDone = true;
    if (meals.snack) goTo(meals.snack, SNACK_AT);
  };

  for (const visit of visits) {
    // Gezi öğle saatinin ortasına denk gelecekse önce yemek yenir
    if (!lunchDone && clock + visit.durationMin / 2 >= LUNCH_AT) eatLunch();
    if (!snackDone && clock >= SNACK_AT) eatSnack();
    goTo(visit);
    if (clock > VISITS_END) fits = false;
  }
  if (!lunchDone && (meals.lunch || visits.length > 0)) eatLunch();
  if (!snackDone) eatSnack();
  if (meals.dinner) goTo(meals.dinner, DINNER_AT);

  return { items, fits };
}

/** Bir yemek yerini öğünü boş olan ve o günkü gezilere en yakın güne yerleştirir */
function assignMeals(foods: Place[], dayVisits: Place[][]): { meals: DayMeals[]; left: Place[] } {
  const meals: DayMeals[] = dayVisits.map(() => ({}));
  const left: Place[] = [];
  // Seçeneği az olan yerler önce yerleşir
  const sorted = [...foods].sort((a, b) => (a.meals?.length ?? 0) - (b.meals?.length ?? 0));

  for (const place of sorted) {
    let best: { day: number; slot: MealSlot; score: number } | null = null;
    for (let day = 0; day < dayVisits.length; day += 1) {
      const slot = SLOT_ORDER.find((s) => place.meals?.includes(s) && !meals[day][s]);
      if (!slot) continue;
      const near = dayVisits[day].length ? Math.min(...dayVisits[day].map((v) => distanceKm(v, place))) : 5;
      const score = near + Object.keys(meals[day]).length * 2;
      if (!best || score < best.score) best = { day, slot, score };
    }
    if (best) meals[best.day][best.slot] = place;
    else left.push(place);
  }
  return { meals, left };
}

/** Seçilen yerleri gün sayısına bölerek saatli gezi planı üretir */
export function createPlan(places: Place[], dayCount: number): PlanResult {
  const route = orderByDistance(places.filter((p) => p.category !== 'food'));
  const foods = places.filter((p) => p.category === 'food');
  const totalMin = route.reduce((sum, p) => sum + p.durationMin, 0);
  const targetMin = totalMin / dayCount;

  // 1) Rota günlere dengeli bölünür
  const dayVisits: Place[][] = Array.from({ length: dayCount }, () => []);
  let elapsed = 0;
  for (const visit of route) {
    const middle = elapsed + visit.durationMin / 2;
    const day = Math.min(dayCount - 1, Math.floor(middle / targetMin));
    dayVisits[day].push(visit);
    elapsed += visit.durationMin;
  }

  // 2) Yemek yerleri uygun öğünlere dağıtılır
  const { meals, left } = assignMeals(foods, dayVisits);

  // 3) Güne sığmayan geziler çıkarılır, başka güne sığıyorsa oraya eklenir
  const overflow: Place[] = [];
  dayVisits.forEach((visits, day) => {
    while (visits.length > 0 && !buildDay(visits, meals[day]).fits) {
      overflow.push(visits.pop() as Place);
    }
  });
  const unscheduled = [...left];
  for (const visit of overflow) {
    const day = dayVisits.findIndex((visits, i) => buildDay(orderByDistance([...visits, visit]), meals[i]).fits);
    if (day >= 0) dayVisits[day] = orderByDistance([...dayVisits[day], visit]);
    else unscheduled.push(visit);
  }

  return {
    days: dayVisits.map((visits, day) => ({ items: buildDay(visits, meals[day]).items })),
    unscheduledIds: unscheduled.map((p) => p.id),
  };
}

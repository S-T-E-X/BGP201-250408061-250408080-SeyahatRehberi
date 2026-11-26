const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

/** Date -> YYYY-AA-GG (cihazın yerel saatine göre) */
export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function fromIsoDate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(iso: string, count: number): string {
  const date = fromIsoDate(iso);
  date.setDate(date.getDate() + count);
  return toIsoDate(date);
}

/** 24 Aralık 2026 */
export function formatDate(iso: string): string {
  const date = fromIsoDate(iso);
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

/** Aralık 2026 */
export function formatMonth(iso: string): string {
  const date = fromIsoDate(iso);
  return `${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function dayName(iso: string): string {
  return DAYS[fromIsoDate(iso).getDay()];
}

const SHORT_DAYS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

export function shortDayName(iso: string): string {
  return SHORT_DAYS[fromIsoDate(iso).getDay()];
}

// Form doğrulama fonksiyonları: hata varsa mesaj, yoksa null döner

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MIN_PASSWORD_LENGTH = 6;
export const MAX_TRIP_DAYS = 10;

export function validateName(name: string): string | null {
  return name.trim().length >= 2 ? null : 'Ad en az 2 karakter olmalı.';
}

export function validateEmail(email: string): string | null {
  if (!email.trim()) return 'E-posta adresini yaz.';
  return EMAIL_PATTERN.test(email.trim()) ? null : 'Geçerli bir e-posta yaz. Örnek: ad@ornek.com';
}

export function validatePassword(password: string): string | null {
  return password.length >= MIN_PASSWORD_LENGTH ? null : `Şifre en az ${MIN_PASSWORD_LENGTH} karakter olmalı.`;
}

export function validatePasswordMatch(password: string, repeat: string): string | null {
  return password === repeat ? null : 'Şifreler aynı değil.';
}

export function validateTitle(title: string): string | null {
  return title.trim().length >= 3 ? null : 'Başlık en az 3 karakter olmalı.';
}

export function validateJournalText(text: string): string | null {
  return text.trim().length >= 10 ? null : 'Notun en az 10 karakter olmalı.';
}

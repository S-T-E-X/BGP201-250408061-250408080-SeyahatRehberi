const ASCII_MAP: Record<string, string> = { ı: 'i', ş: 's', ğ: 'g', ç: 'c', ö: 'o', ü: 'u', â: 'a', î: 'i' };

/** Aramada Türkçe karakter ve büyük/küçük harf farkını yok sayar */
export function normalizeText(text: string): string {
  return text
    .replace(/İ/g, 'i')
    .toLowerCase()
    .replace(/[ışğçöüâî]/g, (char) => ASCII_MAP[char] ?? char);
}

export function createId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

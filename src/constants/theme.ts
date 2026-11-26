// Ortak renk, boşluk ve yazı tanımları

export interface ThemeColors {
  background: string;
  card: string;
  text: string;
  muted: string;
  border: string;
  primary: string;
  primarySoft: string;
  onPrimary: string;
  danger: string;
  dangerSoft: string;
  success: string;
  star: string;
  overlay: string;
  onImage: string;
  sight: string;
  museum: string;
  food: string;
}

export const LIGHT_COLORS: ThemeColors = {
  background: '#F5F7F8',
  card: '#FFFFFF',
  text: '#16262E',
  muted: '#5B6B73',
  border: '#DCE3E6',
  primary: '#0B7A75',
  primarySoft: '#DDF1EF',
  onPrimary: '#FFFFFF',
  danger: '#B3261E',
  dangerSoft: '#FBE9E7',
  success: '#2E7D32',
  star: '#E09B00',
  overlay: 'rgba(10, 25, 30, 0.5)',
  onImage: '#FFFFFF',
  sight: '#0B7A75',
  museum: '#6B4FA0',
  food: '#B8501C',
};

export const DARK_COLORS: ThemeColors = {
  background: '#0F181C',
  card: '#1A262B',
  text: '#EAF1F3',
  muted: '#9DB0B8',
  border: '#2C3B41',
  primary: '#4FC3BC',
  primarySoft: '#17403E',
  onPrimary: '#06201E',
  danger: '#FF8A80',
  dangerSoft: '#4A2320',
  success: '#81C784',
  star: '#FFC94D',
  overlay: 'rgba(5, 12, 15, 0.55)',
  onImage: '#FFFFFF',
  sight: '#4FC3BC',
  museum: '#B9A2EA',
  food: '#F2A27A',
};

export const SPACING = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const RADIUS = { sm: 8, md: 12, lg: 16, round: 999 } as const;
export const FONT_SIZE = { xs: 12, sm: 13, md: 15, lg: 18, xl: 22, xxl: 28 } as const;
export const FONT_WEIGHT = { regular: '400', medium: '600', bold: '700' } as const;

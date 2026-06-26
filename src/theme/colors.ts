/**
 * Paleta Casa do Capitão
 * 80% branco e cinzas · 15% verde institucional · 5% terracota (CTAs)
 */
export const colors = {
  // Fundos
  white: '#FFFFFF',
  grayLight: '#F5F5F5',

  // Bordas
  border: '#E5E5E5',

  // Texto
  text: '#333333',
  textLight: '#666666',
  textMuted: '#999999',

  // Verde institucional (15%)
  primary: '#0E5A3C',
  primaryLight: '#1A6B4A',

  // Terracota — exclusivo para CTAs (5%)
  terracotta: '#C95A2D',

  // Efeitos
  shadow: 'rgba(14, 90, 60, 0.08)',
  overlay: 'rgba(14, 90, 60, 0.65)',

  // Estados
  success: '#0E5A3C',
  error: '#C95A2D',
  warning: '#B7791F',
  info: '#2F6F9F',
  skeleton: '#E9ECE8',
} as const;

export type ColorKey = keyof typeof colors;

import { Platform, type ViewStyle } from 'react-native';

export const colors = {
  navy: '#730b0b', navy2: '#730b0b', blue: '#730b0b', blue2: '#730b0b',
  ink: '#730b0b', muted: '#a73636f8', tint: '#ffe8e8', line: '#efd7d5', bg: '#efd2cd', white: '#da4343',
};
export const maxWidth = '100%';
export const breakpoints = { phone: 680, wide: 900 };

export const shadow = Platform.select({
  ios: { shadowColor: '#aa6137', shadowOpacity: 0.12, shadowRadius: 14, shadowOffset: { width: 0, height: 6 } },
  android: { elevation: 4 },
  default: { boxShadow: '0 6px 22px rgba(27,58,138,0.1)' },
}) as ViewStyle;

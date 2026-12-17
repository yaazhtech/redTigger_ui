import { Platform, type ViewStyle } from 'react-native';

export const colors = {
  navy: '#0a1a4f', navy2: '#0d2468', blue: '#0a6cff', blue2: '#1f55d8',
  ink: '#0b1b4d', muted: '#33426b', tint: '#e8f0ff', line: '#d5deef', bg: '#eef3fb', white: '#fff',
};
export const maxWidth = '100%';
export const breakpoints = { phone: 680, wide: 900 };

export const shadow = Platform.select({
  ios: { shadowColor: '#1b3a8a', shadowOpacity: 0.12, shadowRadius: 14, shadowOffset: { width: 0, height: 6 } },
  android: { elevation: 4 },
  default: { boxShadow: '0 6px 22px rgba(27,58,138,0.1)' },
}) as ViewStyle;

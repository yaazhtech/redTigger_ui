import { Platform, type ViewStyle } from 'react-native';

export const colors = {
  navy: '#730b0b',
  navy2: '#730b0b',

  blue: '#a61919',
  blue2: '#c62828',

  ink: '#4d0808',
  muted: '#854343',

  tint: '#ffe8e8',
  line: '#efd7d5',
  bg: '#fff4f2',

  white: '#ffffff',

  primary: '#730b0b',
  primaryLight: '#c62828',
  primaryDark: '#4d0808',

  input: '#fffafa',
  error: '#c62828',
  success: '#17743a',
};

export const maxWidth = '100%';

export const breakpoints = {
  phone: 680,
  wide: 900,
};

export const shadow = Platform.select({
  ios: {
    shadowColor: '#730b0b',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
  },
  android: {
    elevation: 4,
  },
  default: {
    boxShadow: '0 6px 22px rgba(115,11,11,0.10)',
  },
}) as ViewStyle;
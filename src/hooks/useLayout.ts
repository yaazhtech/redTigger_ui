import { useWindowDimensions } from 'react-native';
import { breakpoints } from '../constants/theme';

export default function useLayout() {
  const { width } = useWindowDimensions();
  return { width, phone: width < breakpoints.phone, wide: width >= breakpoints.wide };
}

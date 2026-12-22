import { useNavigation, type CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AppRoute, RootStackParamList, TabParamList } from '../types';

/** Type-safe navigation helper: go('Events'), go('Legal') … */
export default function useGo() {
  const nav = useNavigation<CompositeNavigationProp<
    BottomTabNavigationProp<TabParamList>,
    NativeStackNavigationProp<RootStackParamList>
  >>();
  return (route: AppRoute) => {
    if (route === 'Home' || route === 'Events' || route === 'Cricket' || route === 'Membership' || route === 'More') {
      nav.navigate('Tabs', { screen: route });
      return;
    }
    nav.navigate(route);
  };
}

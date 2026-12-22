import type { NavItem } from '../types';

const HEADER_ITEMS: NavItem[] = [
  { label: 'Home', route: 'Home' },
  { label: 'About', route: 'About' },
  { label: 'Events', route: 'Events' },
  { label: 'Contact', route: 'Contact' },
];

export default function useNavItems(): NavItem[] {
  return HEADER_ITEMS;
}
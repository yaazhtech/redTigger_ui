import { useAuth } from '../auth/AuthContext';
import { hasRole } from '../auth/permissions';
import { NAV } from '../data/content';
import type { NavItem } from '../types';

export default function useNavItems(): NavItem[] {
  const { user } = useAuth();

  return [
    ...NAV,

    ...(hasRole(user, 'member')
      ? [{
          label: 'Member Area',
          route: 'MemberArea',
        } as NavItem]
      : []),

    ...(hasRole(user, 'admin')
      ? [{
          label: 'Admin',
          route: 'Admin',
        } as NavItem]
      : []),

    user
      ? { label: 'Account', route: 'Account' }
      : { label: 'Log in', route: 'Login' },
  ];
}
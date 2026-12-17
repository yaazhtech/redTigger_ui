import { useAuth } from '../auth/AuthContext';
import { hasRole } from '../auth/permissions';
import { NAV } from '../data/content';
import type { NavItem } from '../types';

/** Menu entries depend on the role of the signed-in person. */
export default function useNavItems(): NavItem[] {
  const { user } = useAuth();
  const base = NAV.filter((n) => n.route !== 'Membership');
  return [
    ...base,
    ...(hasRole(user, 'member') ? [{ label: 'Member Area', route: 'MemberArea' } as NavItem] : []),
    ...(hasRole(user, 'admin') ? [{ label: 'Admin', route: 'Admin' } as NavItem] : []),
    user ? { label: 'Account', route: 'Account' } : { label: 'Log in', route: 'Login' },
  ];
}
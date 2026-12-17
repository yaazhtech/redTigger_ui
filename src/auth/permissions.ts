import type { Profile, Role } from '../types';

export const ROLE_RANK: Record<Role, number> = { user: 1, member: 2, admin: 3 };

/** True when the signed-in person has at least the given role (admin includes member rights). */
export const hasRole = (user: Profile | null, min: Role) => !!user && ROLE_RANK[user.role] >= ROLE_RANK[min];

export const ROLE_LABEL: Record<Role, string> = { user: 'User', member: 'Member', admin: 'Admin (board)' };

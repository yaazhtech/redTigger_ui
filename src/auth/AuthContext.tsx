import React, { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { backend } from '../services/backend';
import type { Profile } from '../types';

type AuthState = {
  user: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  activate: (email: string, password: string, code?: string) => Promise<void>;
  signOut: () => Promise<void>;
  refresh: () => Promise<void>;
};
const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    backend.restore().then(setUser).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);

  const value = useMemo<AuthState>(() => ({
    user, loading,
    signIn: async (e, p) => setUser(await backend.signIn(e, p)),
    activate: async (e, p, c) => setUser(await backend.activateAccount(e, p, c)),
    signOut: async () => { await backend.signOut(); setUser(null); },
    refresh: async () => setUser(await backend.restore()),
  }), [user, loading]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthState {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAuth must be used inside <AuthProvider>');
  return c;
}
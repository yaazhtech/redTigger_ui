import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { backend } from '../services/backend';
import type { Profile } from '../types';

type AuthState = {
  user: Profile | null;
  loading: boolean;

  signIn: (
    email: string,
    password: string
  ) => Promise<void>;

  sendLoginOtp: (
    email: string
  ) => Promise<void>;

  verifyLoginOtp: (
    email: string,
    otp: string
  ) => Promise<void>;

  activate: (
    email: string,
    password: string,
    code?: string
  ) => Promise<void>;

  signOut: () => Promise<void>;

  refresh: () => Promise<void>;
};

const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {

  const [user, setUser] =
    useState<Profile | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    backend.restore()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));

  }, []);

  const value = useMemo<AuthState>(() => ({

    user,
    loading,

    // Send Login OTP
    sendLoginOtp: async (email) => {

      if (!backend.sendLoginOtp) {
        throw new Error(
          'OTP login is unavailable'
        );
      }

      await backend.sendLoginOtp(
        email.trim().toLowerCase()
      );
    },

    // Verify Login OTP
  verifyLoginOtp: async (email, otp) => {

  if (!backend.verifyLoginOtp) {
    throw new Error(
      'OTP verification unavailable'
    );
  }

  const profile = await backend.verifyLoginOtp(
    email.trim().toLowerCase(),
    otp.trim()
  );

  console.log('[Auth] Login successful');
  console.log('[Auth] Role:', profile.role);
  console.log(
    '[Auth] Status:',
    profile.membershipStatus
  );

  setUser(profile);
},
    // Existing password login
    signIn: async (email, password) => {

      const profile = await backend.signIn(
        email,
        password
      );

      setUser(profile);
    },

    // Existing activation
    activate: async (
      email,
      password,
      code
    ) => {

      const profile =
        await backend.activateAccount(
          email,
          password,
          code
        );

      setUser(profile);
    },

    signOut: async () => {

      await backend.signOut();

      setUser(null);
    },

    refresh: async () => {

      const profile = await backend.restore();

      setUser(profile);
    },

  }), [user, loading]);

  return (
    <Ctx.Provider value={value}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth(): AuthState {

  const context = useContext(Ctx);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    );
  }

  return context;
}
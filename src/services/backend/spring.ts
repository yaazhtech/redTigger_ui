import AsyncStorage from '@react-native-async-storage/async-storage';
import { createMockBackend } from './mock';
import { submitMembershipApplication } from '../membershipApplication';
import type { Backend } from './types';
import type { Profile } from '../../types';
import {
  sendLoginOtp,
  verifyLoginOtp,
} from '../membershipApplication';

const KEY = 'rt.token';
type Session = { token: string; profile: Profile };

export function createSpringBackend(url: string): Backend {
  const call = async <T>(path: string, method = 'GET', body?: unknown): Promise<T> => {
    const token = path.startsWith('/auth/') ? null : await AsyncStorage.getItem(KEY);
    const res = await fetch(`${url}/api${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    let data: any = null;
    try { data = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
    if (!res.ok) throw new Error(data?.message ?? (res.status === 401 ? 'Please log in again' : `Request failed (${res.status})`));
    return data as T;
  };
  const start = async (session: Session) => {

  await AsyncStorage.setItem(
    KEY,
    session.token
  );

  return session.profile;
};
  const id = encodeURIComponent;
  const notYet = async (): Promise<never> => { throw new Error('Events are not connected to the server yet'); };

  return {
    restore: async () => ((await AsyncStorage.getItem(KEY)) ? call<Profile>('/members/me') : null),
    signIn: async (email, password) => start(await call<Session>('/auth/login', 'POST', { email, password })),
    activateAccount: async (email, password, code) => start(await call<Session>('/auth/activate', 'POST', { email, password, code })),
    signOut: () => AsyncStorage.removeItem(KEY),
    submitApplication: submitMembershipApplication,
    listApplications: () => call('/admin/applications'),
    decideApplication: async (email, approve) =>
      (await call<{ activationCode?: string }>(`/admin/applications/${id(email)}/decision`, 'POST', { approve })).activationCode,
    listProfiles: () => call('/admin/members'),
    markFeePaid: (email, year) => call<void>(`/admin/members/${id(email)}/fee`, 'PUT', { year }),
    setRole: (email, role) => call<void>(`/admin/members/${id(email)}/role`, 'PUT', { role }),
    listEvents: createMockBackend().listEvents, // demo events until there is an events API
    createEvent: notYet,
    deleteEvent: notYet,
    sendLoginOtp: async (email: string) => {
      console.log('Spring login OTP called:', email);
     await sendLoginOtp(email);
   },

    verifyLoginOtp: async (
  email: string,
  otp: string
) => {

  const session = await verifyLoginOtp(
    email,
    otp
  );

  console.log(
    '[Spring] Login role:',
    session.profile.role
  );

  return start(session);
},
}
}
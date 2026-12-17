import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Backend } from './types';
import type { Application, ClubEvent, Profile } from '../../types';

/* eslint-disable @typescript-eslint/no-explicit-any */
const toProfile = (r: any): Profile => ({ id: r.id, email: r.email, fullName: r.full_name, role: r.role, membershipStatus: 'active', feePaidYear: r.fee_paid_year, activated: !!r.user_id });
const toApplication = (r: any): Application => ({ id: r.id, createdAt: r.created_at, status: r.status, fullName: r.full_name, email: r.email, category: r.category, city: r.data?.city ?? '', data: r.data });
const toEvent = (r: any): ClubEvent => ({ id: r.id, title: r.title, type: r.type, place: r.place, blurb: r.blurb, startsAt: r.starts_at, membersOnly: r.members_only });
const check = (res: { error: { message: string } | null }) => { if (res.error) throw new Error(res.error.message); };

export function createSupabaseBackend(url: string, key: string): Backend {
  const sb = createClient(url, key, { auth: { storage: AsyncStorage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: false } });
  const profileOf = async (userId: string) => {
    const res = await sb.from('profiles').select('*').eq('user_id', userId).single();
    check(res); return toProfile(res.data);
  };

  return {
    async restore() {
      const { data } = await sb.auth.getSession();
      return data.session ? profileOf(data.session.user.id) : null;
    },
    async signIn(email, password) {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw new Error(error.message);
      return profileOf(data.user.id);
    },
    async activateAccount(email, password) {
      const { data, error } = await sb.auth.signUp({ email, password });
      if (error) {
        // the database blocks e-mails without an approved membership
        if (/database error|approved membership/i.test(error.message)) {
          throw new Error('No approved membership found for this email. Apply with "Join Us" first, or wait for the board\'s decision.');
        }
        throw new Error(error.message);
      }
      if (!data.session || !data.user) throw new Error('Check your email to confirm your address, then log in.');
      return profileOf(data.user.id);
    },
    async signOut() { await sb.auth.signOut(); },
    async submitApplication(a) {
      check(await sb.rpc('submit_application', { p_full_name: a.fullName.trim(), p_email: a.email.trim(), p_category: a.category, p_data: a }));
    },
    async listApplications() {
      const res = await sb.from('applications').select('*').order('created_at', { ascending: false });
      check(res); return (res.data ?? []).map(toApplication);
    },
    async decideApplication(id, approve) { check(await sb.rpc('decide_application', { p_id: id, p_approve: approve })); },
    async listProfiles() {
      const res = await sb.from('profiles').select('*').order('created_at', { ascending: false });
      check(res); return (res.data ?? []).map(toProfile);
    },
    async markFeePaid(id, year) { check(await sb.from('profiles').update({ fee_paid_year: year }).eq('id', id)); },
    async setRole(id, role) { check(await sb.from('profiles').update({ role }).eq('id', id)); },
    async listEvents() {
      const res = await sb.from('events').select('*').order('starts_at');
      check(res); return (res.data ?? []).map(toEvent);
    },
    async createEvent(e) {
      check(await sb.from('events').insert({ title: e.title, type: e.type, place: e.place, blurb: e.blurb, starts_at: e.startsAt, members_only: e.membersOnly }));
    },
    async deleteEvent(id) { check(await sb.from('events').delete().eq('id', id)); },
  };
}
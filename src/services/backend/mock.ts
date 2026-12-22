import type { Backend } from './types';
import type { Application, ClubEvent, Profile } from '../../types';

type Member = Profile & { password?: string };
const year = new Date().getFullYear();

// Demo data (demo mode only, in memory, resets on reload)
const members: Member[] = [
  { id: 'm-admin', email: 'admin@redtigers.test', password: 'admin123', fullName: 'Demo Admin', role: 'admin', membershipStatus: 'active', feePaidYear: year, activated: true },
  { id: 'm-member', email: 'member@redtigers.test', password: 'member123', fullName: 'Demo Member', role: 'member', membershipStatus: 'active', feePaidYear: null, activated: true },
  // approved by the board, but has not set a password yet → can use "Activate account"
  { id: 'm-new', email: 'newmember@redtigers.test', fullName: 'Demo New Member', role: 'member', membershipStatus: 'active', feePaidYear: null, activated: false },
];
const applications: Application[] = [
  { id: 'a-1', createdAt: new Date().toISOString(), status: 'pending', fullName: 'Demo Applicant', email: 'applicant@redtigers.test', category: 'student', city: 'Wiesbaden' },
];
let events: ClubEvent[] = [
  { id: 'e-1', title: 'Tech Networking Meetup', type: 'Networking', place: 'Wiesbaden', blurb: 'Meet companies, start-ups and IT professionals and exchange project and product ideas.', startsAt: '2027-01-23T18:00:00.000Z', membersOnly: false },
  { id: 'e-2', title: 'Cricket Training Session', type: 'Cricket', place: 'Wiesbaden', blurb: 'Training session of our cricket department.', startsAt: '2027-02-06T10:00:00.000Z', membersOnly: false },
  { id: 'e-3', title: 'Hackathon Challenge', type: 'Hackathon', place: 'Wiesbaden', blurb: 'Build something together in a hands-on innovation challenge.', startsAt: '2027-03-13T09:00:00.000Z', membersOnly: false },
  { id: 'e-4', title: "Members' Meeting", type: 'Members meeting', place: 'Wiesbaden', blurb: "Annual members' meeting: reports, board discussion and votes.", startsAt: '2027-01-30T17:00:00.000Z', membersOnly: true },
];
let current: string | null = null;
let seq = 100;
const pub = ({ password: _password, ...p }: Member): Profile => p;

export function createMockBackend(): Backend {
  const me = () => { const a = members.find((x) => x.id === current); if (!a) throw new Error('Please log in'); return a; };
  const admin = () => { const a = me(); if (a.role !== 'admin') throw new Error('Admin rights required'); return a; };
  const byId = (id: string) => { const a = members.find((x) => x.id === id); if (!a) throw new Error('Member not found'); return a; };
  const byEmail = (email: string) => members.find((x) => x.email === email.trim().toLowerCase());

  return {
    restore: async () => (current ? pub(me()) : null),
    signIn: async (email, password) => {
      const m = byEmail(email);
      if (m && !m.activated) throw new Error('Please activate your account first (Log in → Activate account).');
      if (!m || m.password !== password) throw new Error('Wrong email or password');
      current = m.id; return pub(m);
    },
    activateAccount: async (email, password) => {
      const m = byEmail(email);
      if (!m) throw new Error('No approved membership found for this email. Apply with "Join Us" first, or wait for the board\'s decision.');
      if (m.activated) throw new Error('This account is already active. Please log in.');
      m.password = password; m.activated = true; current = m.id; return pub(m);
    },
    signOut: async () => { current = null; },
    submitApplication: async (a) => {
      const email = a.email.trim().toLowerCase();
      if (byEmail(email)) throw new Error('This email already belongs to a member. Please log in.');
      if (applications.some((x) => x.email === email && x.status === 'pending')) throw new Error('You already have an open application.');
      applications.push({ id: `a-${++seq}`, createdAt: new Date().toISOString(), status: 'pending', fullName: a.fullName, email, category: a.category, city: a.city, data: a });
    },
    listApplications: async () => { admin(); return [...applications].reverse(); },
    decideApplication: async (id, approve) => {
      admin();
      const a = applications.find((x) => x.id === id && x.status === 'pending');
      if (!a) throw new Error('Application not found or already decided');
      a.status = approve ? 'approved' : 'rejected';
      if (approve) members.push({ id: `m-${++seq}`, email: a.email, fullName: a.fullName, role: 'member', membershipStatus: 'active', feePaidYear: null, activated: false });
    },
    listProfiles: async () => { admin(); return members.map(pub); },
    markFeePaid: async (id, y) => { admin(); byId(id).feePaidYear = y; },
    setRole: async (id, role) => { admin(); byId(id).role = role; },
    listEvents: async () => {
      const r = current ? me().role : null;
      return events.filter((e) => !e.membersOnly || r === 'member' || r === 'admin').sort((a, b) => a.startsAt.localeCompare(b.startsAt));
    },
    createEvent: async (e) => { admin(); events.push({ id: `e-${++seq}`, ...e }); },
    deleteEvent: async (id) => { admin(); events = events.filter((e) => e.id !== id); },
  };
}
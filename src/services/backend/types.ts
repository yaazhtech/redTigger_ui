import type { Application, ClubEvent, NewEvent, Profile, Role } from '../../types';
import type { MembershipApplication } from '../../types/membership';

/** Flow: submitApplication (Join Us) → admin decides → activateAccount (set password) → signIn. */
export interface Backend {
  restore(): Promise<Profile | null>;
  signIn(email: string, password: string): Promise<Profile>;
  /** Only works for e-mails the board has approved. */
  activateAccount(email: string, password: string, code?: string): Promise<Profile>;
  signOut(): Promise<void>;
  /** Public – "Join Us" form, no login needed. */
  submitApplication(application: MembershipApplication): Promise<void>;
  // admin only
  listApplications(): Promise<Application[]>;
  /** May return a one-time activation code. */
  decideApplication(applicationId: string, approve: boolean): Promise<string | void>;
  listProfiles(): Promise<Profile[]>;
  markFeePaid(profileId: string, year: number): Promise<void>;
  setRole(profileId: string, role: Role): Promise<void>;
  createEvent(event: NewEvent): Promise<void>;
  deleteEvent(id: string): Promise<void>;
  // everyone (members-only events are filtered by the server)
  listEvents(): Promise<ClubEvent[]>;

 sendLoginOtp?: (
  email: string
) => Promise<void>;

verifyLoginOtp?: (
  email: string,
  otp: string
) => Promise<Profile>;
}
import type { ImageSourcePropType } from 'react-native';
import type { NavigatorScreenParams } from '@react-navigation/native';
import type { MembershipApplication } from './membership';

export type ApplicationStatus = 'pending' | 'approved' | 'rejected';
export type Application = { id: string; createdAt: string; status: ApplicationStatus; fullName: string; email: string; category: string; city: string; data?: MembershipApplication };
export type TabParamList = { Home: undefined; Events: undefined; Cricket: undefined; Membership: undefined; More: undefined };
export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList> | undefined;
  About: undefined;
  TechNetwork: undefined;
  Contact: undefined;
  Legal: undefined;
  Login: undefined;
  Register: undefined;
  Account: undefined;
  MemberArea: undefined;
  Admin: undefined;
  Privacy: undefined;
  DeleteAccount: undefined;
  Support: undefined;
};
/** Every route name the app can navigate to (tab or stack screen). */
export type AppRoute = keyof TabParamList | Exclude<keyof RootStackParamList, 'Tabs'>;

export type Role = 'user' | 'member' | 'admin';
export type MembershipStatus = 'none' | 'pending' | 'active' | 'rejected';

export type Profile = { id: string; email: string; fullName: string; role: Role; membershipStatus: MembershipStatus; feePaidYear: number | null; activated: boolean };

export type NewEvent = Omit<ClubEvent, 'id'>;

export type NavItem = { label: string; route: AppRoute };
export type Feature = { icon: string; title: string; text: string; route: AppRoute };

export type ApplicationForm = { name: string; email: string; note?: string };

export type EventType =
  | 'Networking'
  | 'Cricket'
  | 'Hackathon';

export type ClubEvent = {
  eventId: string;
  title: string;
  type: EventType;
  date: string;
  place: string;
  description: string;
  membersOnly: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt?: string | null;
};


export type EventItem = Omit<
  ClubEvent,
  'startsAt' | 'membersOnly'
> & {
  image: ImageSourcePropType;
  startsAt?: string;
  membersOnly?: boolean;
};

export type ApiClubEvent = {
  eventId: string;
  title: string;
  type: EventType;
  date: string;
  place: string;
  description: string;
  membersOnly: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt?: string | null;
};

export type EventRequest = {
  title: string;
  type: EventType;
  date: string;
  place: string;
  description: string;
  membersOnly: boolean;
};
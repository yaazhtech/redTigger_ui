import type { Backend } from './types';
import { createSpringBackend } from './spring';

export const apiUrl = (
  process.env.EXPO_PUBLIC_API_URL ||
  'http://localhost:8080'
).replace(/\/+$/, '');

export const isMock = false;

export const backend: Backend =
  createSpringBackend(apiUrl);

  export type EventType =
  | 'Networking'
  | 'Cricket'
  | 'Hackathon';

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
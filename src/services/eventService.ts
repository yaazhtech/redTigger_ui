import AsyncStorage from
  '@react-native-async-storage/async-storage';

import { apiUrl } from './backend';

import type {
  ApiClubEvent,
  EventRequest,
} from '../types';

const TOKEN_KEY = 'rt.token';

const BASE_URL = '/api/admin/events';

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {

  const token = await AsyncStorage.getItem(TOKEN_KEY);

  const url = `${apiUrl}${BASE_URL}${path}`;

  console.log('EVENT API:', url);

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token
        ? { Authorization: `Bearer ${token}` }
        : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => null);

  console.log('EVENT API STATUS:', response.status);

  if (!response.ok) {
    throw new Error(
      data?.message ??
      data?.detail ??
      `Request failed (${response.status})`
    );
  }

  return data as T;
}

// CREATE EVENT
export function createEvent(
  event: EventRequest
): Promise<ApiClubEvent> {

  return request('/createEvent', {
    method: 'POST',
    body: JSON.stringify(event),
  });
}

// GET ALL ADMIN EVENTS
export function getAdminEvents():
  Promise<ApiClubEvent[]> {

  return request('/getAllAdminEvents');
}

// GET EVENTS FOR HOME AND EVENTS PAGE
export function getEvents():
  Promise<ApiClubEvent[]> {

  return request('/allEvents');
}

// GET EVENT BY ID
export function getEventById(
  eventId: string
): Promise<ApiClubEvent> {

  return request(
    `/${encodeURIComponent(eventId)}`
  );
}

// UPDATE EVENT
export function updateEvent(
  eventId: string,
  event: EventRequest
): Promise<ApiClubEvent> {

  return request(
    `/${encodeURIComponent(eventId)}`,
    {
      method: 'PUT',
      body: JSON.stringify(event),
    }
  );
}

// DELETE EVENT
// DELETE EVENT
export function deleteEvent(
  eventId: string
): Promise<{ message: string }> {

  return request(
    `/delete/${encodeURIComponent(eventId)}`,
    {
      method: 'DELETE',
    }
  );
}

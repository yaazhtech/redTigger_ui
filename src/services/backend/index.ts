import type { Backend } from './types';
import { createSpringBackend } from './spring';

export const apiUrl = (
  process.env.EXPO_PUBLIC_API_URL ||
  'http://localhost:8080'
).replace(/\/+$/, '');

export const isMock = false;

export const backend: Backend =
  createSpringBackend(apiUrl);
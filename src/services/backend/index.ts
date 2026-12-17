import type { Backend } from './types';
import { createMockBackend } from './mock';
import { createSupabaseBackend } from './supabase';
import { createSpringBackend } from './spring';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

/** No Supabase keys → demo mode with in-memory data and test accounts. */
const api = process.env.EXPO_PUBLIC_API_URL;
export const isMock = !api && !(url && key);
export const backend: Backend = api ? createSpringBackend(api)
  : isMock ? createMockBackend() : createSupabaseBackend(url as string, key as string);
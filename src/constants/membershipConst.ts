import { FEES } from './config';
import type { Category, CricketLevel, Interest, PaymentMethod } from '../types/membership';

/** Students are free. NOTE: make this official in the fee schedule (members' meeting). */
export const STUDENT_FEE = 0;
export const feeFor = (c: Category) => (c === 'student' ? STUDENT_FEE : FEES.annual);

export const CATEGORIES: { key: Category; label: string; hint: string }[] = [
  { key: 'student', label: 'Student', hint: 'Enrolled at a university / Hochschule · free' },
  { key: 'itProfessional', label: 'IT professional', hint: 'Employed or self-employed in IT' },
  { key: 'other', label: 'Others', hint: 'Entrepreneurs, sports enthusiasts, anyone else' },
];
export const INTERESTS: { key: Interest; label: string }[] = [
  { key: 'tech', label: 'Tech & business' }, { key: 'sports', label: 'Sports (cricket)' }, { key: 'both', label: 'Both' },
];
export const CRICKET_LEVELS: { key: CricketLevel; label: string }[] = [
  { key: 'none', label: 'Just watching' }, { key: 'beginner', label: 'Beginner' },
  { key: 'intermediate', label: 'Intermediate' }, { key: 'advanced', label: 'Advanced' },
];
export const PAYMENTS: { key: PaymentMethod; label: string }[] = [
  { key: 'transfer', label: 'Bank transfer' }, { key: 'sepa', label: 'SEPA direct debit' },
];
export const GERMAN_STATES = [
  'Baden-Württemberg', 'Bayern', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg', 'Hessen', 'Mecklenburg-Vorpommern',
  'Niedersachsen', 'Nordrhein-Westfalen', 'Rheinland-Pfalz', 'Saarland', 'Sachsen', 'Sachsen-Anhalt', 'Schleswig-Holstein', 'Thüringen',
];
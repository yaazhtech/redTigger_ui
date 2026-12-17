import { isEmail } from './validators';
import type { ApplicationErrors, MembershipApplication as A } from '../types/membership';

const PHONE = /^\+?[0-9][0-9 ()/.-]{6,19}$/;
const PLZ = /^\d{5}$/;
export const isGermany = (country: string) => /^(germany|deutschland|de)$/i.test(country.trim());

/** DD.MM.YYYY → Date (null if invalid). German date format. */
export function parseDateDE(v: string): Date | null {
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(v.trim());
  if (!m) return null;
  const [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(y, mo - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d ? dt : null;
}
export function ageOn(birth: Date, today = new Date()) {
  let a = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) a--;
  return a;
}
export const ageOf = (dob: string) => { const d = parseDateDE(dob); return d ? ageOn(d) : null; };

export function validateApplication(f: A): ApplicationErrors {
  const e: ApplicationErrors = {};
  const need = (k: keyof A, msg: string) => { if (!String(f[k]).trim()) e[k] = msg; };

  if (!/\S+\s+\S+/.test(f.fullName.trim())) e.fullName = 'Enter first and last name';
  if (!isEmail(f.email)) e.email = 'Enter a valid email address';
  if (!PHONE.test(f.phone.trim())) e.phone = 'Enter a valid phone number, e.g. +49 611 1234567';

  if (!/\d/.test(f.street) || f.street.trim().length < 4) e.street = 'Street and house number, e.g. Bahnhofstraße 5';
  const de = isGermany(f.country);
  if (de ? !PLZ.test(f.postalCode.trim()) : f.postalCode.trim().length < 3) e.postalCode = de ? 'Postal code (PLZ) has 5 digits' : 'Enter postal code';
  need('city', 'Enter your city');
  need('country', 'Enter your country');
  if (de) need('state', 'Select your federal state (Bundesland)');

  const birth = parseDateDE(f.dateOfBirth);
  const age = birth ? ageOn(birth) : null;
  if (!birth || age === null || age < 0 || age > 110) e.dateOfBirth = 'Use DD.MM.YYYY, e.g. 24.03.1995';
  else if (age < 18) {
    need('guardianName', 'Parent / legal guardian name is required for under 18');
    if (!f.guardianConsent) e.guardianConsent = 'A parent or legal guardian must consent';
  }

  if (f.category === 'student') {
    need('university', 'Enter your university / Hochschule');
    const d = parseDateDE(f.enrolledUntil);
    if (!d) e.enrolledUntil = 'Enrolment valid until (DD.MM.YYYY)';
    else if (d < new Date()) e.enrolledUntil = 'Your enrolment has to be current';
  } else if (f.category === 'itProfessional') {
    need('employer', 'Where do you work? (company / employer)');
  } else {
    need('occupation', 'Tell us briefly what you do');
  }

  if (!f.acceptDataProtection) e.acceptDataProtection = 'Required to process your application';
  if (!f.acceptStatutes) e.acceptStatutes = 'Please accept the statutes and fee schedule';
  return e;
}
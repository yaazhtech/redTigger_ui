import type { MembershipApplication as A } from '../types/membership';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8080';

const INTEREST = { tech: 'TECH_BUSINESS', sports: 'SPORTS_CRICKET', both: 'BOTH' } as const;
const CRICKET = { none: 'WATCHING', beginner: 'BEGINNER', intermediate: 'INTERMEDIATE', advanced: 'ADVANCED' } as const;
const OCCUPATION = { student: 'STUDENT', itProfessional: 'IT_PROFESSIONAL', other: 'OTHER' } as const;
const PAYMENT = { transfer: 'BANK_TRANSFER', sepa: 'SEPA_DIRECT_DEBIT' } as const;

export async function submitMembershipApplication(f: A): Promise<void> {
  const res = await fetch(`${API_URL}/api/membership/memberRegistration`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: f.fullName.trim(),
      email: f.email.trim(),
      phone: f.phone.trim().replace(/\./g, ''),
      dateOfBirth: f.dateOfBirth.trim().split('.').reverse().join('-'), // DD.MM.YYYY -> YYYY-MM-DD
      street: f.street,
      postalCode: f.postalCode.trim(),
      city: f.city,
      country: f.country.trim(),
      federalState: f.state,
      interest: INTEREST[f.interest],
      cricketExperience: f.interest === 'tech' ? null : CRICKET[f.cricketLevel],
      occupation: OCCUPATION[f.category],
      university: f.university,
      enrolledUntil: f.enrolledUntil,
      company: f.employer,
      jobTitle: f.jobTitle,
      occupationDetail: f.occupation,
      paymentMethod: PAYMENT[f.paymentMethod],
      guardianName: f.guardianName,
      guardianConsent: f.guardianConsent,
      privacyAccepted: f.acceptDataProtection,
      statutesAccepted: f.acceptStatutes,
      newsletterOptIn: f.newsletter,
      message: f.note,
    }),
  });

  if (res.status === 409) throw new Error('An application with this email already exists.');
  if (!res.ok) throw new Error(`Application failed (${res.status}). Please check your details.`);
}
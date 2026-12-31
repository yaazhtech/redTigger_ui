import type { MembershipApplication as A } from '../types/membership';
import type { ApiClubEvent, Profile } from '../types';

const API_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8044';

// Backend enum mappings
const INTEREST = {
  tech: 'TECH_BUSINESS',
  sports: 'SPORTS_CRICKET',
  both: 'BOTH',
} as const;

const CRICKET = {
  none: 'WATCHING',
  beginner: 'BEGINNER',
  intermediate: 'INTERMEDIATE',
  advanced: 'ADVANCED',
} as const;

const OCCUPATION = {
  student: 'STUDENT',
  itProfessional: 'IT_PROFESSIONAL',
  other: 'OTHER',
} as const;

// const PAYMENT = {
//   transfer: 'BANK_TRANSFER',
//   sepa: 'SEPA_DIRECT_DEBIT',
// } as const;

// Convert DD.MM.YYYY to YYYY-MM-DD
const convertDateToISO = (date: string): string => {
  const value = date.trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const match = value.match(
    /^(\d{2})\.(\d{2})\.(\d{4})$/
  );

  if (!match) {
    throw new Error(
      'Please enter your date of birth in DD.MM.YYYY format.'
    );
  }

  const [, day, month, year] = match;

  return `${year}-${month}-${day}`;
};

// Build request according to RegisterRequest.java
const buildRegistrationPayload = (f: A) => ({
  fullName: f.fullName.trim(),
  email: f.email.trim().toLowerCase(),
  otp: f.otp.trim(),
  phone: f.phone.trim(),

  dateOfBirth: convertDateToISO(f.dateOfBirth),

  street: f.street.trim(),
  postalCode: f.postalCode.trim(),
  city: f.city.trim(),
  country: f.country.trim(),
  federalState: f.state?.trim() || '',

  interest: INTEREST[f.interest],
  cricketExperience: CRICKET[f.cricketLevel],
  occupation: OCCUPATION[f.category],

  company: f.employer?.trim() || '',
  jobTitle: f.jobTitle?.trim() || '',

  //paymentMethod: PAYMENT[f.paymentMethod],

  privacyAccepted: f.acceptDataProtection,
  statutesAccepted: f.acceptStatutes,
  newsletterOptIn: f.newsletter,
  message: f.note?.trim() || '',
});

// ==========================
// SEND REGISTRATION OTP
// ==========================
export async function sendRegistrationOtp(
  email: string
): Promise<void> {
  const res = await fetch(
    `${API_URL}/api/membership/registration-otp`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
      }),
    }
  );

  if (!res.ok) {
    const data = await res.json().catch(() => null);

    throw new Error(
      data?.message ??
        'Unable to send OTP. Please try again.'
    );
  }
}

// ==========================
// VERIFY REGISTRATION OTP
// ==========================
export async function verifyRegistrationOtp(
  email: string,
  otp: string
): Promise<void> {
  const res = await fetch(
    `${API_URL}/api/membership/verify-registration-otp`,
   
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        otp: otp.trim(),
      }),
    }
  );

  const data = await res.json().catch(() => null);

  if (!res.ok || data?.verified !== true) {
    throw new Error(
      data?.message ?? 'Invalid or expired OTP.'
    );
  }
}

// ==========================
// MEMBER REGISTRATION
// ==========================
export async function submitMembershipApplication(
  f: A
): Promise<void> {
  const payload = buildRegistrationPayload(f);

  const res = await fetch(
    `${API_URL}/api/membership/memberRegistration`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    }
  );

  if (res.status === 409) {
    throw new Error(
      'An application with this email already exists.'
    );
  }

  if (!res.ok) {
    const data = await res.json().catch(() => null);

    console.error(
      'Registration failed:',
      res.status,
      data
    );

    throw new Error(
      data?.message ??
        data?.error ??
        `Registration failed (${res.status}).`
    );
  }
}

// ==========================
// SEND LOGIN OTP
// ==========================
export async function sendLoginOtp(
  email: string
): Promise<void> {

  const res = await fetch(
    `${API_URL}/api/auth/send-otp`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
      }),
    }
  );

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      data?.message ??
      data?.error ??
      'Unable to send login OTP.'
    );
  }
}


  export async function verifyLoginOtp(
  email: string,
  otp: string
): Promise<{
  token: string;
  profile: Profile;
}> {  

  const res = await fetch(
    `${API_URL}/api/auth/verify-otp`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        otp: otp.trim(),
      }),
    }
  );

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(
      data?.message ??
      'Invalid or expired OTP.'
    );
  }

  if (!data?.token || !data?.profile) {
    throw new Error('Invalid login response.');
  }

  console.log(
    '[Login] Role:',
    data.profile.role
  );

  return data;
}

// ==========================
// GET EVENTS FOR HOME AND EVENTS PAGE
// ==========================
export async function getEvents(): Promise<ApiClubEvent[]> {
  const url = `${API_URL}/api/allEvents`;

  console.log('EVENT API:', url);

  const res = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(`Unable to load events (${res.status}).`);
  }

  return await res.json();
}
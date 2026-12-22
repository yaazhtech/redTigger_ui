export type Category = 'student' | 'itProfessional' | 'other';
export type Interest = 'tech' | 'sports' | 'both';
export type CricketLevel = 'none' | 'beginner' | 'intermediate' | 'advanced';
export type PaymentMethod = 'transfer' | 'sepa';

export type MembershipApplication = {
  // person
  fullName: string; email: string; phone: string; dateOfBirth: string; // DD.MM.YYYY // 22.09.1998
  // address (Germany)
  street: string; postalCode: string; city: string; state: string; country: string;
  // interests
  interest: Interest; cricketLevel: CricketLevel;
  // category
  category: Category;
  university: string;    // student
  employer: string; jobTitle: string;          // IT professional
  occupation: string;                          // other
  // payment (not for students)
  paymentMethod: PaymentMethod;
  // minors (under 18)
  guardianName: string; guardianConsent: boolean;
  // consents
  acceptDataProtection: boolean; acceptStatutes: boolean; newsletter: boolean;
  note: string;
  otp: string;
};
export type ApplicationErrors = Partial<Record<keyof MembershipApplication, string>>;
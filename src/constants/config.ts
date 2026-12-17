export const ASSOCIATION = {
  name: 'Red Tigers Tech & Sports Network',
  legalName: 'Red Tigers Tech & Sports Network e.V.',
  status: 'e.V. in formation',            // register entry pending (Amtsgericht Wiesbaden)
  seat: 'Wiesbaden, Germany',
  foundedOn: '2026-10-25',
  tagline: 'Connect. Collaborate. Grow.',
  partner: 'Hessian Cricket Association (HCV)',
  contactEmail: 'info@example.org',        // TODO: replace with the association email
  social: { linkedin: '', youtube: '', x: '', instagram: '' } as Record<string, string>, // TODO: add profile URLs
};

export const FEES = {
  currency: 'EUR',
  annual: 30,            // per member and calendar year, full fee even when joining mid-year
  admission: 0,          // no admission fee
  firstEventWiesbaden: 5,
  dueDays: 28,           // due within four weeks after admission, then by 31 January
};

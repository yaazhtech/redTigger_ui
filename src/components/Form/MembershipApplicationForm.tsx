import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Card, Button, s } from '../ui';
import { Field, ChipGroup, CheckRow, Pair, FormSection } from '../Form/FormControls';
import { CATEGORIES, INTERESTS, CRICKET_LEVELS, PAYMENTS, GERMAN_STATES, feeFor } from '../../constants/membershipConst';
import { validateApplication, ageOf, isGermany } from '../../utils/applicationValidation';
import { submitMembershipApplication } from '../../services/membershipApplication';
import { errMsg } from '../../utils/errors';
import { euro } from '../../utils/format';
import { colors } from '../../constants/theme';
import type { ApplicationErrors, MembershipApplication as A } from '../../types/membership';

const EMPTY: A = {
  fullName: '', email: '', phone: '', dateOfBirth: '',
  street: '', postalCode: '', city: '', state: 'Hessen', country: 'Germany',
  interest: 'both', cricketLevel: 'beginner',
  category: 'itProfessional', university: '', enrolledUntil: '', employer: '', jobTitle: '', occupation: '',
  paymentMethod: 'transfer', guardianName: '', guardianConsent: false,
  acceptDataProtection: false, acceptStatutes: false, newsletter: false, note: '',
};

export default function MembershipApplicationForm({ onSubmit = submitMembershipApplication }: { onSubmit?: (f: A) => Promise<unknown> }) {
  const [f, setF] = useState<A>(EMPTY);
  const [err, setErr] = useState<ApplicationErrors>({});
  const [status, setStatus] = useState<'idle' | 'busy' | 'sent'>('idle');
  const [formError, setFormError] = useState('');
  const set = <K extends keyof A>(k: K) => (v: A[K]) => setF((p) => ({ ...p, [k]: v }));

  const fee = feeFor(f.category);
  const age = ageOf(f.dateOfBirth);
  const minor = age !== null && age < 18;
  const de = isGermany(f.country);

  const submit = async () => {
    setFormError('');
    const e = validateApplication(f);
    setErr(e);
    if (Object.keys(e).length) return setFormError('Please check the highlighted fields.');
    setStatus('busy');
    try { await onSubmit(f); setStatus('sent'); } catch (x) { setFormError(errMsg(x)); setStatus('idle'); }
  };

  if (status === 'sent') {
    return (
      <Card style={{ padding: 22, gap: 8 }}>
        <Text style={s.title}>Thank you, {f.fullName.split(' ')[0]}!</Text>
        <Text style={s.body}>Your application is ready to send; please confirm it in your mail app. The board will decide on your admission{fee ? ` and then send the details for the €${fee} annual fee` : ' (students are free of charge)'}.</Text>
      </Card>
    );
  }

  return (
    <Card style={{ padding: 22, gap: 14 }}>
      <Text style={s.title}>Apply for membership</Text>

      <FormSection title="Personal details" />
      <Field label="Full name" value={f.fullName} onChangeText={set('fullName')} error={err.fullName} autoComplete="name" />
      <Pair>
        <Field label="Email" value={f.email} onChangeText={set('email')} error={err.email} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
        <Field label="Phone" value={f.phone} onChangeText={set('phone')} error={err.phone} keyboardType="phone-pad" placeholder="+49 611 1234567" autoComplete="tel" />
      </Pair>
      <Field label="Date of birth" value={f.dateOfBirth} onChangeText={set('dateOfBirth')} error={err.dateOfBirth} placeholder="DD.MM.YYYY" keyboardType="numbers-and-punctuation" />
      {minor && (
        <View style={{ gap: 10 }}>
          <Field label="Parent / legal guardian (full name)" value={f.guardianName} onChangeText={set('guardianName')} error={err.guardianName} />
          <CheckRow label="I am the parent or legal guardian and consent to this membership." value={f.guardianConsent} onChange={set('guardianConsent')} error={err.guardianConsent} />
        </View>
      )}

      <FormSection title="Address" />
      <Field label="Street and house number" value={f.street} onChangeText={set('street')} error={err.street} autoComplete="street-address" />
      <Pair>
        <Field label={de ? 'Postal code (PLZ)' : 'Postal code'} value={f.postalCode} onChangeText={set('postalCode')} error={err.postalCode} keyboardType="number-pad" maxLength={de ? 5 : 10} />
        <Field label="City" value={f.city} onChangeText={set('city')} error={err.city} />
      </Pair>
      <Field label="Country" value={f.country} onChangeText={set('country')} error={err.country} />
      {de && <ChipGroup label="Federal state (Bundesland)" options={GERMAN_STATES.map((k) => ({ key: k, label: k }))} value={f.state} onChange={set('state')} error={err.state} />}

      <FormSection title="Professional interest" />
      <ChipGroup options={INTERESTS} value={f.interest} onChange={set('interest')} />
      {f.interest !== 'tech' && <ChipGroup label="Cricket experience" options={CRICKET_LEVELS} value={f.cricketLevel} onChange={set('cricketLevel')} />}

      <FormSection title="I am a …" />
      <ChipGroup options={CATEGORIES} value={f.category} onChange={set('category')} />
      <Text style={[s.body, { fontSize: 12 }]}>{CATEGORIES.find((c) => c.key === f.category)?.hint}</Text>
      {f.category === 'student' && (
        <View style={{ gap: 12 }}>
          <Field label="University / Hochschule" value={f.university} onChangeText={set('university')} error={err.university} />
          <Field label="Enrolment valid until" value={f.enrolledUntil} onChangeText={set('enrolledUntil')} error={err.enrolledUntil} placeholder="DD.MM.YYYY" hint="End of the current semester. Please keep your Immatrikulationsbescheinigung ready; we may ask for proof." keyboardType="numbers-and-punctuation" />
        </View>
      )}
      {f.category === 'itProfessional' && (
        <Pair>
          <Field label="Company / employer (where you work)" value={f.employer} onChangeText={set('employer')} error={err.employer} />
          <Field label="Job title (optional)" value={f.jobTitle} onChangeText={set('jobTitle')} />
        </Pair>
      )}
      {f.category === 'other' && <Field label="What do you do?" value={f.occupation} onChangeText={set('occupation')} error={err.occupation} hint="e.g. founder, freelancer, sports coach" />}

      <View style={{ backgroundColor: colors.tint, borderRadius: 12, padding: 14 }}>
        <Text style={{ color: colors.navy2, fontSize: 22, fontWeight: '800' }}>{fee === 0 ? 'Free for students' : `${euro(fee)} per year`}</Text>
        <Text style={[s.body, { fontSize: 12 }]}>{fee === 0 ? 'No annual fee for enrolled students.' : 'Due within 4 weeks after admission, then by 31 January each year. No admission fee.'}</Text>
      </View>
      {fee > 0 && (
        <View style={{ gap: 6 }}>
          <ChipGroup label="Payment method" options={PAYMENTS} value={f.paymentMethod} onChange={set('paymentMethod')} />
          {f.paymentMethod === 'sepa' && <Text style={[s.body, { fontSize: 12 }]}>We do not collect bank details here. After admission you receive the SEPA mandate form to sign.</Text>}
        </View>
      )}

      <FormSection title="Consent" />
      <CheckRow label="I have read the privacy information and agree that my data is processed for my application and membership (GDPR / BDSG)." value={f.acceptDataProtection} onChange={set('acceptDataProtection')} error={err.acceptDataProtection} />
      <CheckRow label="I accept the statutes and the fee schedule of Red Tigers Tech & Sports Network." value={f.acceptStatutes} onChange={set('acceptStatutes')} error={err.acceptStatutes} />
      <CheckRow label="I would like event news by email (optional, withdrawable at any time)." value={f.newsletter} onChange={set('newsletter')} />
      <Field label="Message (optional)" value={f.note} onChangeText={set('note')} multiline />

      {!!formError && <Text style={{ color: '#d33', fontSize: 13 }}>{formError}</Text>}
      <Button label={status === 'busy' ? 'Please wait…' : 'Send application'} variant="blue" onPress={status === 'busy' ? undefined : submit} style={{ alignSelf: 'flex-start' }} />
    </Card>
  );
}
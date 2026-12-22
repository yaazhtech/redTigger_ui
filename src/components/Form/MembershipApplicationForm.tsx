import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
} from 'react-native';

import { Card, Button, s } from '../ui';
import { Field, ChipGroup, CheckRow, Pair, FormSection } from '../Form/FormControls';
import { CATEGORIES, INTERESTS, CRICKET_LEVELS, PAYMENTS, GERMAN_STATES, feeFor } from '../../constants/membershipConst';
import { validateApplication, ageOf, isGermany } from '../../utils/applicationValidation';
import { submitMembershipApplication,sendRegistrationOtp,verifyRegistrationOtp } from '../../services/membershipApplication';
import { errMsg } from '../../utils/errors';
import { euro } from '../../utils/format';
import { colors } from '../../constants/theme';
import type { ApplicationErrors, MembershipApplication as A } from '../../types/membership';
import { isEmail } from '../../utils/validators';

const EMPTY: A = {
  fullName: '', email: '', phone: '', dateOfBirth: '',
  street: '', postalCode: '', city: '', state: 'Hessen', country: 'Germany',
  interest: 'both', cricketLevel: 'beginner',
  category: 'itProfessional', university: '',  employer: '', jobTitle: '', occupation: '',
  paymentMethod: 'transfer', guardianName: '', guardianConsent: false,
  acceptDataProtection: false, acceptStatutes: false, newsletter: false, note: '', otp: ''}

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
const [otpSent, setOtpSent] = useState(false);
const [otpSending, setOtpSending] = useState(false);
const [otpEmail, setOtpEmail] = useState('');
const [resendSeconds, setResendSeconds] = useState(0);
const [otpMessage, setOtpMessage] = useState('');
const [otpError, setOtpError] = useState('');
const [otpVerified, setOtpVerified] = useState(false);
const [otpVerifying, setOtpVerifying] = useState(false);

useEffect(() => {
  if (resendSeconds <= 0) return;

  const timer = setTimeout(() => {
    setResendSeconds((seconds) => seconds - 1);
  }, 1000);

  return () => clearTimeout(timer);
}, [resendSeconds]);

const handleSendOtp = async () => {
  const email = f.email.trim().toLowerCase();

  setOtpError('');
  setOtpMessage('');

  if (!isEmail(email)) {
    setOtpError('Please enter a valid email address.');
    return;
  }

  if (otpSending || resendSeconds > 0) return;

  setOtpSending(true);

  try {
    await sendRegistrationOtp(email);

    setOtpSent(true);
    setOtpEmail(email);
    setResendSeconds(60);
    setF((prev) => ({ ...prev, otp: '' }));
    setOtpVerified(false);
    setOtpMessage('OTP sent successfully to your email.');
  } catch (error) {
    setOtpError(errMsg(error));
  } finally {
    setOtpSending(false);
  }
};

const handleVerifyOtp = async () => {
  setOtpError('');
  setOtpMessage('');

  if (f.email.trim().toLowerCase() !== otpEmail) {
    setOtpError('Please request an OTP for this email.');
    return;
  }

  if (!/^\d{6}$/.test(f.otp)) {
    setOtpError('Enter a valid 6-digit OTP.');
    return;
  }

  setOtpVerifying(true);

  try {
    await verifyRegistrationOtp(f.email, f.otp);

    setOtpVerified(true);
    setOtpMessage('Email verified successfully.');
    setOtpError('');

  } catch (error) {
    setOtpVerified(false);
    setOtpError(errMsg(error));

  } finally {
    setOtpVerifying(false);
  }
};

 const submit = async () => {
  setFormError('');

  const e = validateApplication(f);
  setErr(e);

  if (Object.keys(e).length) {
    setFormError('Please check the highlighted fields.');
    return;
  }

  if (
    !otpSent ||
    otpEmail !== f.email.trim().toLowerCase()
  ) {
    setFormError('Please request an OTP for your email.');
    return;
  }

  if (!/^\d{6}$/.test(f.otp)) {
    setFormError('Please enter a valid 6-digit OTP.');
    return;
  }
if (!otpVerified) {
  setFormError('Please verify your email OTP before submitting.');
  return;
}
  setStatus('busy');

  try {
    await onSubmit(f);
    setStatus('sent');
  } catch (error) {
    setFormError(errMsg(error));
    setStatus('idle');
  }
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
     <View style={{ gap: 10 }}>

  <View style={{
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  }}>
    <Field
      label="Email"
      value={f.email}
      onChangeText={(value) => {
        set('email')(value);

        if (value.trim().toLowerCase() !== otpEmail) {
          setOtpSent(false);
          setOtpMessage('');
          setF((prev) => ({ ...prev, otp: '' }));
        }
      }}
      error={err.email}
      keyboardType="email-address"
      autoCapitalize="none"
      autoComplete="email"
    />

    <Pressable
      accessibilityRole="button"
      disabled={otpSending || resendSeconds > 0}
      onPress={handleSendOtp}
      style={{
        marginTop: 22,
        backgroundColor:
          resendSeconds > 0 ? '#b87b7b' : colors.navy,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 8,
        minWidth: 85,
        minHeight: 42,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {otpSending ? (
        <ActivityIndicator size="small" color="#ffffff" />
      ) : (
        <Text style={{
          color: '#ffffff',
          fontSize: 12,
          fontWeight: '700',
        }}>
          {resendSeconds > 0
            ? `Resend ${resendSeconds}s`
            : otpSent
              ? 'Resend OTP'
              : 'Send OTP'}
        </Text>
      )}
    </Pressable>
  </View>

  {!!otpError && (
    <Text style={{ color: '#c62828', fontSize: 12 }}>
      {otpError}
    </Text>
  )}

 {otpSent && (
  <View style={{ gap: 8 }}>

    <View style={{
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 8,
    }}>

      <Field
        label="Verification OTP"
        value={f.otp}
        onChangeText={(value) => {
          set('otp')(value.replace(/\D/g, '').slice(0, 6));
          setOtpVerified(false);
          setOtpMessage('');
          setOtpError('');
        }}
        keyboardType="number-pad"
        maxLength={6}
        placeholder="Enter 6-digit OTP"
        autoComplete="one-time-code"
        editable={!otpVerified}
      />

      <Pressable
        accessibilityRole="button"
        disabled={otpVerifying || otpVerified}
        onPress={handleVerifyOtp}
        style={{
          backgroundColor: otpVerified
            ? '#198754'
            : '#a61919',
          paddingHorizontal: 14,
          height: 44,
          borderRadius: 8,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {otpVerifying ? (
          <ActivityIndicator color="#ffffff" size="small" />
        ) : (
          <Text style={{
            color: '#ffffff',
            fontSize: 13,
            fontWeight: '700',
          }}>
            {otpVerified ? '✓ Verified' : 'Verify OTP'}
          </Text>
        )}
      </Pressable>

    </View>

    {!!otpMessage && (
      <Text style={{
        color: '#198754',
        fontSize: 13,
      }}>
        {otpMessage}
      </Text>
    )}

    {!!otpError && (
      <Text style={{
        color: '#c62828',
        fontSize: 13,
      }}>
        {otpError}
      </Text>
    )}

  </View>
)}

  <Field
    label="Phone"
    value={f.phone}
    onChangeText={set('phone')}
    error={err.phone}
    keyboardType="phone-pad"
    placeholder="+49 611 1234567"
    autoComplete="tel"
  />

</View>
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
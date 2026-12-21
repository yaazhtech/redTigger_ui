import React, { useState } from 'react';
import { Text } from 'react-native';

import ScreenLayout from '../ScreenLayout';
import Field from '../Field';

import {
  Card,
  SectionTitle,
  Button,
  Link,
  s,
} from '../ui';

import { useAuth } from '../../auth/AuthContext';
import useGo from '../../hooks/useGo';
import { isEmail } from '../../utils/validators';
import { errMsg } from '../../utils/errors';

export default function LoginOtpForm() {

  const {
    sendLoginOtp,
    verifyLoginOtp,
  } = useAuth();

  const go = useGo();

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Send Login OTP
  const send = async () => {

    setError('');
    setNotice('');

    const normalizedEmail =
      email.trim().toLowerCase();

    if (!isEmail(normalizedEmail)) {

      setError('Enter a valid email address');

      return;
    }

    setBusy(true);

    try {

      await sendLoginOtp(normalizedEmail);

      setEmail(normalizedEmail);
      setSent(true);
      setOtp('');

      setNotice(
        'Login OTP sent successfully. Check your email.'
      );

    } catch (e) {

      setError(errMsg(e));

    } finally {

      setBusy(false);
    }
  };

  // Verify Login OTP
  const verify = async () => {

    setError('');
    setNotice('');

    if (!/^\d{6}$/.test(otp.trim())) {

      setError('Enter the 6-digit OTP');

      return;
    }

    setBusy(true);

    try {

      await verifyLoginOtp(
        email.trim().toLowerCase(),
        otp.trim()
      );

      go('Account');

    } catch (e) {

      setError(errMsg(e));

    } finally {

      setBusy(false);
    }
  };

  return (
    <ScreenLayout>

      <SectionTitle title="Member log in" />

      <Card
        style={{
          padding: 22,
          gap: 12,
          maxWidth: 480,
          width: '100%',
          alignSelf: 'center',
        }}
      >

        <Text style={s.body}>
          Enter your registered email address
          to receive a login OTP.
        </Text>

        <Field
          label="Email"
          value={email}
          editable={!sent && !busy}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        {sent && (

          <Field
            label="Login OTP"
            value={otp}
            editable={!busy}
            onChangeText={(value: string) =>
              setOtp(
                value.replace(/\D/g, '').slice(0, 6)
              )
            }
            keyboardType="number-pad"
            autoComplete="one-time-code"
          />

        )}

        {!!notice && (

          <Text style={{ color: 'green' }}>
            {notice}
          </Text>

        )}

        {!!error && (

          <Text style={{ color: '#d33' }}>
            {error}
          </Text>

        )}

        <Button
          label={
            busy
              ? 'Please wait...'
              : sent
                ? 'Verify OTP & log in'
                : 'Send OTP'
          }
          variant="blue"
          onPress={
            busy
              ? undefined
              : sent
                ? verify
                : send
          }
          style={{ alignSelf: 'flex-start' }}
        />

        {sent && (

          <>

            <Link
              label="Resend OTP"
              onPress={() => {
                if (!busy) void send();
              }}
            />

            <Link
              label="Change email"
              onPress={() => {

                if (busy) return;

                setSent(false);
                setOtp('');
                setError('');
                setNotice('');
              }}
            />

          </>

        )}

        <Text style={s.body}>
          Not a member yet?
        </Text>

        <Button
          label="Join Us"
          variant="navy"
          onPress={() => go('Membership')}
          style={{ alignSelf: 'flex-start' }}
        />

      </Card>

    </ScreenLayout>
  );
}
import React from 'react';
import { Text } from 'react-native';

import ScreenLayout from '../../components/ScreenLayout';
import { Card, SectionTitle, Button, s } from '../ui';
import useGo from '../../hooks/useGo';

import LoginOtpForm from './LoginOtpForm';

export default function AuthForm({
  mode
}: {
  mode: 'login' | 'register';
}) {
  const go = useGo();

  // Login using Email + OTP only
  if (mode === 'login') {
    return <LoginOtpForm />;
  }

  // New member registration
  return (
    <ScreenLayout>

      <SectionTitle title="Join Red Tigers" />

      <Card
        style={{
          padding: 22,
          gap: 12,
          maxWidth: 480,
          width: '100%',
          alignSelf: 'center'
        }}
      >

        <Text style={s.body}>
          Complete your registration to become a member
          of Red Tigers.
        </Text>

        <Button
          label="Sign up"
          variant="blue"
          onPress={() => go('Membership')}
          style={{
            alignSelf: 'flex-start'
          }}
        />

        <Button
          label="Already a member? Log in"
          variant="navy"
          onPress={() => go('Login')}
          style={{
            alignSelf: 'flex-start'
          }}
        />

      </Card>

    </ScreenLayout>
  );
}
import React, { useState } from 'react';
import { Text } from 'react-native';
import ScreenLayout from '../../components/ScreenLayout';
import Field from '../../components/Field';
import { Card, SectionTitle, Button, Link, s } from '../ui';
import { useAuth } from '../../auth/AuthContext';
import useGo from '../../hooks/useGo';
import { isEmail } from '../../utils/validators';
import { errMsg } from '../../utils/errors';
import { isMock } from '../../services/backend';

/** mode "login" = members log in · mode "register" = "Activate account" (only for e-mails approved by the board). */
export default function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const { signIn, activate } = useAuth();
  const go = useGo();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const login = mode === 'login';

  const submit = async () => {
    setError('');
    if (!isEmail(email)) return setError('Enter a valid email address');
    if (password.length < 8) return setError('Password needs at least 8 characters');
    if (!login && password !== confirm) return setError('The passwords do not match');
    setBusy(true);
    try {
      if (login) await signIn(email.trim(), password); else await activate(email.trim(), password, code.trim());
      go('Account');
    } catch (e) { setError(errMsg(e)); } finally { setBusy(false); }
  };

  return (
    <ScreenLayout>
      <SectionTitle title={login ? 'Member log in' : 'Activate your account'} />
      <Card style={{ padding: 22, gap: 12, maxWidth: 480, width: '100%', alignSelf: 'center' }}>
        {!login && <Text style={s.body}>Use the email address from your approved application and choose a password. Only members approved by the board can activate an account.</Text>}
        <Field label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
        {!login && <Field label="Activation code (from the board)" value={code} onChangeText={setCode} autoCapitalize="none" />}
        <Field label={login ? 'Password' : 'Choose a password'} value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" />
        {!login && <Field label="Repeat password" value={confirm} onChangeText={setConfirm} secureTextEntry autoCapitalize="none" />}
        {!!error && <Text style={{ color: '#d33', fontSize: 13 }}>{error}</Text>}
        <Button label={busy ? 'Please wait…' : login ? 'Log in' : 'Activate account'} variant="blue" onPress={busy ? undefined : submit} style={{ alignSelf: 'flex-start' }} />
        {login ? (
          <>
            <Link label="Approved by the board? Activate your account" onPress={() => go('Register')} />
            <Text style={[s.body, { marginTop: 6 }]}>Not a member yet? Apply first:</Text>
            <Button label="Join Us" variant="navy" onPress={() => go('Membership')} style={{ alignSelf: 'flex-start' }} />
          </>
        ) : (
          <>
            <Link label="Already activated? Log in" onPress={() => go('Login')} />
            <Link label="Not a member yet? Join Us" onPress={() => go('Membership')} />
          </>
        )}
        {isMock && (
          <Text style={[s.body, { fontSize: 12, marginTop: 6 }]}>
            Demo mode – log in: admin@redtigers.test / admin123 · member@redtigers.test / member123{'\n'}
            Activate: newmember@redtigers.test (any password, 8+ characters)
          </Text>
        )}
      </Card>
    </ScreenLayout>
  );
}
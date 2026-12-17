import React, { type ReactNode } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import { Card, Button, s } from '../components/ui';
import useGo from '../hooks/useGo';
import { useAuth } from './AuthContext';
import { hasRole } from './permissions';
import { colors } from '../constants/theme';
import type { Role } from '../types';

/** Route guard. UX only: the database rules (see supabase/schema.sql) are what really protect the data. */
export default function RequireRole({ min, children }: { min: Role; children: ReactNode }) {
  const { user, loading } = useAuth();
  const go = useGo();
  if (loading) return <ScreenLayout><ActivityIndicator color={colors.blue} /></ScreenLayout>;
  if (!user) {
    return (
      <ScreenLayout><Card style={{ padding: 22, gap: 10 }}>
        <Text style={s.title}>Please log in</Text>
        <Text style={s.body}>You need an account to see this page.</Text>
        <Button label="Log in" variant="blue" onPress={() => go('Login')} style={{ alignSelf: 'flex-start' }} />
      </Card></ScreenLayout>
    );
  }
  if (!hasRole(user, min)) {
    return (
      <ScreenLayout><Card style={{ padding: 22, gap: 10 }}>
        <Text style={s.title}>No access</Text>
        <Text style={s.body}>This page is for {min === 'admin' ? 'board members (admins)' : 'members'} only.</Text>
        <Button label="Back to home" onPress={() => go('Home')} style={{ alignSelf: 'flex-start' }} />
      </Card></ScreenLayout>
    );
  }
  return <>{children}</>;
}

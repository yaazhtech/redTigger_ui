import React from 'react';
import { View, Text, Pressable } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import RoleBadge from '../components/RoleBadge';
import RequireRole from '../auth/RequireRole';
import { useAuth } from '../auth/AuthContext';
import { hasRole } from '../auth/permissions';
import { Card, SectionTitle, Button, s } from '../components/ui';
import useGo from '../hooks/useGo';

function Content() {
  const { user, signOut } = useAuth();
  const go = useGo();
  if (!user) return null;
  return (
    <ScreenLayout>
      <SectionTitle title="My account" />
      <View style={{ gap: 14 }}>
        <Card style={{ padding: 22, gap: 6 }}>
          <Text style={s.title}>{user.fullName || user.email}</Text>
          <Text style={s.body}>{user.email}</Text>
          <RoleBadge role={user.role} />
        </Card>

        <Card style={{ padding: 20, gap: 12 }}>

  <Text style={s.title}>
    Account Settings
  </Text>

  <Text style={s.body}>
    Manage your account and personal information.
  </Text>

  <Pressable
    onPress={() => go('DeleteAccount')}
    style={{
      borderWidth: 1,
      borderColor: '#C8102E',
      borderRadius: 10,
      padding: 14,
      alignItems: 'center',
    }}
  >
    <Text
      style={{
        color: '#C8102E',
        fontWeight: '700',
      }}
    >
      Delete Account
    </Text>
  </Pressable>

</Card>
        <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
          {hasRole(user, 'member') && <Button label="Member area" variant="blue" onPress={() => go('MemberArea')} />}
          {hasRole(user, 'admin') && <Button label="Admin" variant="navy" onPress={() => go('Admin')} />}
         
         
          <Button label="Log out" variant="ghost" arrow={false} onPress={async () => { await signOut(); go('Home'); }} />
        </View>
      </View>
    </ScreenLayout>
  );
}
export default function AccountScreen() { return <RequireRole min="user"><Content /></RequireRole>; }
import React from 'react';
import { Text, View } from 'react-native';
import { ROLE_LABEL } from '../auth/permissions';
import type { Role } from '../types';

const BG: Record<Role, string> = { user: '#e8f0ff', member: '#dff5e6', admin: '#ffe9c7' };
const FG: Record<Role, string> = { user: '#1f55d8', member: '#17743a', admin: '#9a5b00' };

export default function RoleBadge({ role }: { role: Role }) {
  return (
    <View style={{ backgroundColor: BG[role], borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, alignSelf: 'flex-start' }}>
      <Text style={{ color: FG[role], fontSize: 12, fontWeight: '700' }}>{ROLE_LABEL[role]}</Text>
    </View>
  );
}

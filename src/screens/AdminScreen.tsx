import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import ApplicationsPanel from '../components/admin/ApplicationsPanel';
import MembersPanel from '../components/admin/MembersPanel';
import EventsPanel from '../components/admin/EventsPanel';
import RequireRole from '../auth/RequireRole';
import { SectionTitle, s } from '../components/ui';
import { colors } from '../constants/theme';

const TABS = ['Applications', 'Members', 'Events'] as const;
type Tab = (typeof TABS)[number];

function Content() {
  const [tab, setTab] = useState<Tab>('Applications');
  return (
    <ScreenLayout>
      <SectionTitle title="Admin" />
      <Text style={[s.body, { marginBottom: 12 }]}>Board tools: decide on applications, track fees and manage events.</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 14 }}>
        {TABS.map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={{ paddingHorizontal: 16, paddingVertical: 9, borderRadius: 999, backgroundColor: tab === t ? colors.navy : colors.tint }}>
            <Text style={{ color: tab === t ? '#fff' : colors.navy, fontWeight: '600' }}>{t}</Text>
          </Pressable>
        ))}
      </View>
      {tab === 'Applications' && <ApplicationsPanel />}
      {tab === 'Members' && <MembersPanel />}
      {tab === 'Events' && <EventsPanel />}
    </ScreenLayout>
  );
}
export default function AdminScreen() { return <RequireRole min="admin"><Content /></RequireRole>; }

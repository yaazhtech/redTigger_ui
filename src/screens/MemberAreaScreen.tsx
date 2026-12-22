import React from 'react';
import { View, Text } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import EventCard from '../components/EventCard';
import RoleBadge from '../components/RoleBadge';
import RequireRole from '../auth/RequireRole';
import { useAuth } from '../auth/AuthContext';
import { Card, SectionTitle, Bullets, s } from '../components/ui';
import useLoad from '../hooks/useLoad';
import { backend } from '../services/backend';
import { toEventItem } from '../utils/events';
import { FEES } from '../constants/config';
import { euro } from '../utils/format';

function Content() {
  const { user } = useAuth();
  const year = new Date().getFullYear();
  const { data } = useLoad(() => backend.listEvents(), [user?.id]);
  if (!user) return null;
  const paid = user.feePaidYear === year;
  const mine = (data ?? []).filter((e) => e.membersOnly).map(toEventItem);
  return (
    <ScreenLayout>
      <SectionTitle title="Member area" />
      <View style={{ gap: 14 }}>
        <Card style={{ padding: 22, gap: 6 }}>
          <Text style={s.title}>Welcome, {user.fullName || user.email}</Text>
          <RoleBadge role={user.role} />
        </Card>
        <Card style={{ padding: 22, gap: 6 }}>
          <Text style={s.title}>Membership fee {year}</Text>
          <Text style={[s.body, { color: paid ? '#17743a' : '#9a5b00', fontWeight: '700' }]}>{paid ? 'Paid. Thank you!' : `${euro(FEES.annual)} due`}</Text>
          {!paid && <Text style={s.body}>Due within {FEES.dueDays / 7} weeks after admission, then by 31 January. Pay by bank transfer or SEPA direct debit to the association's account.</Text>}
        </Card>
        <Card style={{ padding: 22, gap: 6 }}>
          <Text style={s.title}>Your rights as a member (statutes § 8)</Text>
          <Bullets items={[
            'Vote at the members\' meeting, which takes place at least once a year',
            'Elect the board and the cash auditor, and approve the annual report',
            'Give a written proxy; one member may hold at most two proxies',
            'Take part by video conference or postal vote when the board allows it',
          ]} />
        </Card>
        <View style={{ gap: 10 }}>
          <Text style={s.title}>Members-only events</Text>
          {mine.length === 0 && <Text style={s.body}>No members-only events right now.</Text>}
          {mine.map((e) => <EventCard key={e.id} event={e} detailed />)}
        </View>
      </View>
    </ScreenLayout>
  );
}
export default function MemberAreaScreen() { return <RequireRole min="member"><Content /></RequireRole>; }

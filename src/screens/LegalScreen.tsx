import React from 'react';
import { View, Text } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import { Card, SectionTitle, s } from '../components/ui';
import { STATUTES, BOARD, BOARD_NOTE, FOUNDING_MEMBERS } from '../data/legal';
import { ASSOCIATION as A } from '../constants/config';
import { dateDE } from '../utils/format';

export default function LegalScreen() {
  return (
    <ScreenLayout>
      <SectionTitle title="Statutes & board" />
      <Text style={[s.body, { marginBottom: 14 }]}>
        {A.legalName} ({A.status}). Founded {dateDE(A.foundedOn)} in Wiesbaden; entry in the register of associations at the Wiesbaden local court is pending. This is a summary: the German statutes are the legally binding version.
      </Text>
      <Card style={{ padding: 22, marginBottom: 16, gap: 6 }}>
        <Text style={s.title}>Board</Text>
        {BOARD.map((b) => <Text key={b.name} style={s.body}>{b.role}: <Text style={{ fontWeight: '700' }}>{b.name}</Text></Text>)}
        <Text style={[s.body, { marginTop: 4 }]}>{BOARD_NOTE}</Text>
        <Text style={[s.title, { marginTop: 12 }]}>Founding members</Text>
        <Text style={s.body}>{FOUNDING_MEMBERS.join(', ')}</Text>
      </Card>
      <View style={{ gap: 10 }}>
        {STATUTES.map((x) => (
          <Card key={x.ref} style={{ padding: 18 }}>
            <Text style={s.title}>{x.ref} · {x.title}</Text>
            <Text style={[s.body, { marginTop: 4 }]}>{x.text}</Text>
          </Card>
        ))}
      </View>
    </ScreenLayout>
  );
}

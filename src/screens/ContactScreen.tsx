import React from 'react';
import { Text, Linking } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import { Card, SectionTitle, Link, s } from '../components/ui';
import { ASSOCIATION as A } from '../constants/config';

export default function ContactScreen() {
  return (
    <ScreenLayout>
      <SectionTitle title="Contact" />
      <Card style={{ padding: 22, gap: 8 }}>
        <Text style={s.title}>{A.name}</Text>
        <Text style={s.body}>{A.seat}</Text>
        <Link label={A.contactEmail} onPress={() => Linking.openURL(`mailto:${A.contactEmail}`)} />
        <Text style={[s.body, { marginTop: 8 }]}>We cooperate with the {A.partner}, companies, universities and other associations and institutions.</Text>
      </Card>
    </ScreenLayout>
  );
}

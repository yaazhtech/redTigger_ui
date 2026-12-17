import React from 'react';
import { View, Text } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import EventCard from '../components/EventCard';
import { SectionTitle, s } from '../components/ui';
import useLayout from '../hooks/useLayout';
import { EVENTS } from '../data/content';
import { FEES } from '../constants/config';
import { euro } from '../utils/format';

export default function EventsScreen() {
  const { wide } = useLayout();
  return (
    <ScreenLayout>
      <SectionTitle title="Upcoming Events" />
      <Text style={[s.body, { marginBottom: 14 }]}>Admission to the first event in Wiesbaden is {euro(FEES.firstEventWiesbaden)} per person. Event fees only cover event costs.</Text>
      <View style={{ flexDirection: wide ? 'row' : 'column', flexWrap: 'wrap', gap: 14 }}>
        {EVENTS.map((e) => <View key={e.id} style={{ width: wide ? '32%' : '100%' }}><EventCard event={e} detailed /></View>)}
      </View>
    </ScreenLayout>
  );
}

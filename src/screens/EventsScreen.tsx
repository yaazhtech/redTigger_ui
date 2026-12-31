import React from 'react';
import { Text } from 'react-native';

import ScreenLayout from '../components/ScreenLayout';
import UpcomingEvents from '../components/UpcomingEvents';

import {
  Card,
  SectionTitle,
  s,
} from '../components/ui';

import useLayout from '../hooks/useLayout';

export default function EventsScreen() {
  const { wide } = useLayout();

  return (
    <ScreenLayout>

      <SectionTitle title="Red Tigers Events" />

      <Card style={{ padding: 22, gap: 12 }}>

        <Text style={s.title}>
          Connect Through Technology and Sports
        </Text>

        <Text style={s.body}>
          Discover professional networking events,
          technology workshops, entrepreneur meetings
          and cricket activities.
        </Text>

      </Card>

      {/* Display all upcoming events */}
      <UpcomingEvents wide={wide} />

    </ScreenLayout>
  );
}
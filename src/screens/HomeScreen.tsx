import useGo from '../hooks/useGo';
import React, { useEffect, useState } from 'react';
import { View, type ViewStyle } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import EventCard from '../components/EventCard';
import JoinBanner from '../components/JoinBanner';
import { SectionTitle } from '../components/ui';
import useLayout from '../hooks/useLayout';
import { FEATURES, EVENTS } from '../data/content';
import { maxWidth } from '../constants/theme';
import { getEvents } from '../services/eventService';
import { toEventItem } from '../utils/events';
import type { ApiClubEvent } from '../types';

export default function HomeScreen() {
  const go = useGo();
  const { wide, phone } = useLayout();
  const pad: ViewStyle = { maxWidth, width: '100%', alignSelf: 'center', paddingHorizontal: phone ? 16 : 24 };
  const row: ViewStyle = { flexDirection: wide ? 'row' : 'column', gap: phone ? 10 : 16 };
 const [events, setEvents] =
  useState<ApiClubEvent[]>([]);

useEffect(() => {

  const loadEvents = async () => {

    try {

      const data = await getEvents();

      console.log('HOME EVENTS:', data);

      setEvents(data ?? []);

    } catch (e) {

      console.error('HOME EVENTS ERROR:', e);
    }
  };

  void loadEvents();

}, []);

  return (
    <ScreenLayout bare>
      <Hero onExplore={() => go('Events')} onJoin={() => go('Membership')} />
      <View style={[pad, { paddingTop: 22 }]}>
        <View style={row}>{FEATURES.map((f) => <FeatureCard key={f.title} item={f} wide={wide} onPress={() => go(f.route)} />)}</View>
      </View>
      <View style={[pad, { paddingTop: 30 }]}>
        <SectionTitle title="Upcoming Events" onAll={() => go('Events')} />
        <View style={row}>{events.map((e) => <EventCard key={e.eventId} event={toEventItem(e)} wide={wide} onPress={() => go('Events')} />)}</View>
      </View>
      <View style={[pad, { paddingTop: 26 }]}><JoinBanner onPress={() => go('Membership')} /></View>
    </ScreenLayout>
  );
}

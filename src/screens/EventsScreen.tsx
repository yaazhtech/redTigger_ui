import React, {
  useCallback,
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  ActivityIndicator,
} from 'react-native';

import ScreenLayout from '../components/ScreenLayout';
import EventCard from '../components/EventCard';

import {
  SectionTitle,
  s,
} from '../components/ui';

import useLayout from '../hooks/useLayout';

import { getEvents } from '../services/eventService';
import { toEventItem } from '../utils/events';
import { useAuth } from '../auth/AuthContext';

import type { ApiClubEvent } from '../types';

export default function EventsScreen() {

  const { wide } = useLayout();
  const { user } = useAuth();

  const [events, setEvents] =
    useState<ApiClubEvent[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadEvents = useCallback(async () => {

    setLoading(true);
    setError('');

    try {

      const data = await getEvents();

      console.log('EVENTS RESPONSE:', data);

      setEvents(data ?? []);

    } catch (e) {

      console.error('EVENTS ERROR:', e);

      setError(
        e instanceof Error
          ? e.message
          : 'Unable to load events'
      );

    } finally {

      setLoading(false);
    }

  }, []);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents, user?.role]);

  return (
    <ScreenLayout>

      <SectionTitle title="Upcoming Events" />

      {loading && (
        <ActivityIndicator size="large" />
      )}

      {!!error && (
        <Text style={{ color: 'red' }}>
          {error}
        </Text>
      )}

      {!loading && !error && events.length === 0 && (
        <Text style={s.body}>
          No events available.
        </Text>
      )}

      <View
        style={{
          flexDirection: wide ? 'row' : 'column',
          flexWrap: 'wrap',
          gap: 14,
        }}
      >

        {events.map((event) => (

          <View
            key={event.eventId}
            style={{
              width: wide ? '32%' : '100%',
            }}
          >

            <EventCard
             key={event.eventId}
              event={toEventItem(event)}
              detailed
            />

          </View>

        ))}

      </View>

    </ScreenLayout>
  );
}
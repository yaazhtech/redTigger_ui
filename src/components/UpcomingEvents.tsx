import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  ActivityIndicator,
} from 'react-native';

import { getEvents } from '../services/membershipApplication';
import type { ApiClubEvent } from '../types';

type Props = {
  wide?: boolean;
  onViewAll?: () => void;
  limit?: number;
};

type EventData = {
  eventId?: string;
  id?: string;
  title?: string;
  type?: string;
  date?: string;
  place?: string;
  description?: string;
  membersOnly?: boolean;
};

const IMAGES = {
  tech: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=85',
  cricket: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1200&q=85',
  networking: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=85',
};

function getEventImage(type?: string): string {
  const value = (type ?? '').toLowerCase();

  if (value.includes('cricket') || value.includes('sport')) {
    return IMAGES.cricket;
  }

  if (
    value.includes('tech') ||
    value.includes('workshop') ||
    value.includes('business')
  ) {
    return IMAGES.tech;
  }

  return IMAGES.networking;
}

function parseEventDate(value?: string): Date | null {
  if (!value) return null;

  const match = value.match(
    /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/
  );

  const date = match
    ? new Date(
        Number(match[3]),
        Number(match[2]) - 1,
        Number(match[1])
      )
    : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(value?: string): string {
  const date = parseEventDate(value);

  return date
    ? date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'Date to be announced';
}

export default function UpcomingEvents({
  onViewAll,
  limit,
}: Props) {
  const { width } = useWindowDimensions();

  const desktop = width >= 900;
  const tablet = width >= 600 && width < 900;

  const [events, setEvents] = useState<ApiClubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let mounted = true;

    async function loadEvents() {
      setLoading(true);
      setError('');

      try {
        const data = await getEvents();

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const upcoming = data
          .filter(item => {
            const event = item as EventData;
            const date = parseEventDate(event.date);

            return (
              date !== null &&
              date.getTime() >= today.getTime()
            );
          })
          .sort((a, b) => {
            const first = parseEventDate(
              (a as EventData).date
            );

            const second = parseEventDate(
              (b as EventData).date
            );

            return (
              (first?.getTime() ?? 0) -
              (second?.getTime() ?? 0)
            );
          });

        if (mounted) {
          // Home page: limited events.
          // Events page: display all events.
          setEvents(
            limit !== undefined
              ? upcoming.slice(0, limit)
              : upcoming
          );
        }
      } catch (e) {
        console.error('Upcoming events error:', e);

        if (mounted) {
          setError('Unable to load upcoming events.');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    void loadEvents();

    return () => {
      mounted = false;
    };
  }, [retry, limit]);

  return (
    <View style={styles.section}>
      <View style={styles.headingRow}>
        <View>
          <Text style={styles.heading}>
            Upcoming Events
          </Text>

          <View style={styles.line} />
        </View>

        {onViewAll && (
          <Pressable onPress={onViewAll}>
            <Text style={styles.link}>
              View All →
            </Text>
          </Pressable>
        )}
      </View>

      {loading && (
        <ActivityIndicator
          size="large"
          color="#800000"
        />
      )}

      {!loading && error !== '' && (
        <View style={styles.empty}>
          <Text style={styles.title}>
            {error}
          </Text>

          <Pressable onPress={() => setRetry(v => v + 1)}>
            <Text style={styles.link}>
              Try Again
            </Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && events.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.title}>
            More events coming soon
          </Text>

          <Text style={styles.description}>
            Stay connected for technology meetups,
            cricket matches and networking sessions.
          </Text>
        </View>
      )}

      {!loading && !error && events.length > 0 && (
        <View
          style={[
            styles.cards,
            desktop && styles.desktopCards,
            tablet && styles.tabletCards,
          ]}
        >
          {events.map((item, index) => {
            const event = item as EventData;

            return (
              <View
                key={event.eventId ?? event.id ?? index}
                style={[
                  styles.card,
                  desktop && styles.desktopCard,
                  tablet && styles.tabletCard,
                ]}
              >
                <Image
                  source={{
                    uri: getEventImage(event.type),
                  }}
                  style={styles.image}
                  resizeMode="cover"
                />

                <View style={styles.content}>
                  <View style={styles.tag}>
                    <Text style={styles.tagText}>
                      {event.type || 'Community Event'}
                    </Text>
                  </View>

                  <Text style={styles.title}>
                    {event.title || 'Red Tigers Event'}
                  </Text>

                  <Text style={styles.date}>
                    {formatDate(event.date)}
                  </Text>

                  {!!event.place && (
                    <Text style={styles.description}>
                      Location: {event.place}
                    </Text>
                  )}

                  {!!event.description && (
                    <Text
                      style={styles.description}
                      numberOfLines={3}
                    >
                      {event.description}
                    </Text>
                  )}

                  {onViewAll && (
                    <Pressable onPress={onViewAll}>
                      <Text style={styles.link}>
                        View Events →
                      </Text>
                    </Pressable>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 20,
    marginVertical: 20,
  },

  headingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#760b0b',
  },

  line: {
    width: 45,
    height: 3,
    backgroundColor: '#b91c1c',
    marginTop: 6,
  },

  cards: {
    gap: 18,
  },

  desktopCards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'stretch',
  },

  tabletCards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'stretch',
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f0dada',
  },

  desktopCard: {
    width: '31.8%',
  },

  tabletCard: {
    width: '48%',
  },

  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#f3e4e4',
  },

  content: {
    padding: 18,
    gap: 10,
  },

  tag: {
    alignSelf: 'flex-start',
    backgroundColor: '#fce8e8',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },

  tagText: {
    color: '#8b0000',
    fontSize: 12,
    fontWeight: '700',
  },

  title: {
    color: '#520b0b',
    fontSize: 21,
    fontWeight: '700',
  },

  date: {
    color: '#991b1b',
    fontSize: 15,
    fontWeight: '600',
  },

  description: {
    color: '#554545',
    fontSize: 15,
    lineHeight: 23,
  },

  link: {
    color: '#a00d0d',
    fontSize: 15,
    fontWeight: '700',
  },

  empty: {
    padding: 24,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    gap: 10,
  },
});
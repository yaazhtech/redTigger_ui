import React, {
  useCallback,
  useEffect,
  useState,
} from 'react';

import {
   Alert,
  View,
  Text,
  Switch,
  Pressable,
  Platform,
} from 'react-native';

import Field from '../Field';
import { Card, Button, s } from '../ui';
import { Row, SmallButton, ErrorText } from './Row';
import { colors } from '../../constants/theme';

import {
  createEvent,
  getAdminEvents,
  updateEvent,
  deleteEvent,
} from '../../services/eventService';

import type {
  ApiClubEvent,
  EventRequest,
  EventType,
} from '../../types';

const TYPES: EventType[] = [
  'Networking',
  'Cricket',
  'Hackathon',
];

const EMPTY_FORM: EventRequest = {
  title: '',
  type: 'Networking',
  date: '',
  place: '',
  description: '',
  membersOnly: false,
};

export default function EventsPanel() {

  const [events, setEvents] =
    useState<ApiClubEvent[]>([]);

  const [form, setForm] =
    useState<EventRequest>({ ...EMPTY_FORM });

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const loadEvents = useCallback(async () => {

    try {
      const data = await getAdminEvents();

      console.log('ADMIN EVENTS:', data);
      
      setEvents(data ?? []);


    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : 'Unable to load events'
      );
    }

  }, []);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  const resetForm = () => {
    setForm({ ...EMPTY_FORM });
    setEditingId(null);
    setError('');
  };

  const saveEvent = async () => {

    if (busy) return;

    setError('');

    if (
      !form.title.trim() ||
      !form.date.trim() ||
      !form.place.trim()
    ) {
      setError('Please complete all required fields');
      return;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
      setError('Enter date in YYYY-MM-DD format');
      return;
    }

    const payload: EventRequest = {
      title: form.title.trim(),
      type: form.type,
      date: form.date.trim(),
      place: form.place.trim(),
      description: form.description.trim(),
      membersOnly: form.membersOnly,
    };

    setBusy(true);

    try {

      if (editingId) {
        await updateEvent(editingId, payload);
      } else {
        await createEvent(payload);
      }

      resetForm();
      await loadEvents();

    } catch (e) {

      setError(
        e instanceof Error
          ? e.message
          : 'Unable to save event'
      );

    } finally {
      setBusy(false);
    }
  };

  const editEvent = (event: ApiClubEvent) => {

    setEditingId(event.eventId);

    setForm({
      title: event.title,
      type: event.type,
      date: event.date,
      place: event.place,
      description: event.description ?? '',
      membersOnly: event.membersOnly,
    });

    setError('');
  };

const removeEvent = (event: ApiClubEvent) => {

  const confirmDelete = async () => {

    try {

      setError('');

      console.log('Deleting event:', event.eventId);

      const response = await deleteEvent(event.eventId);

      console.log('Delete response:', response.message);

      if (editingId === event.eventId) {
        resetForm();
      }

      await loadEvents();

    } catch (e) {

      console.error('Delete event error:', e);

      setError(
        e instanceof Error
          ? e.message
          : 'Unable to delete event'
      );
    }
  };

  // Browser confirmation
  if (Platform.OS === 'web') {

    const confirmed = window.confirm(
      `Are you sure you want to delete "${event.title}"?`
    );

    if (confirmed) {
      void confirmDelete();
    }

    return;
  }

  // Android / iOS confirmation
  Alert.alert(
    'Delete Event',
    `Are you sure you want to delete "${event.title}"?`,
    [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          void confirmDelete();
        },
      },
    ]
  );
};

  return (
    <View style={{ gap: 14 }}>

      <Card style={{ padding: 16, gap: 12 }}>

        <Text style={s.title}>
          {editingId ? 'Edit Event' : 'Create Event'}
        </Text>

        <ErrorText text={error} />

        <Field
          label="Event Title"
          value={form.title}
          onChangeText={(title) =>
            setForm({ ...form, title })
          }
        />

        <Text style={s.title}>Event Type</Text>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          {TYPES.map((type) => (
            <Pressable
              key={type}
              onPress={() =>
                setForm({ ...form, type })
              }
              style={{
                padding: 10,
                borderRadius: 20,
                backgroundColor:
                  form.type === type
                    ? colors.navy
                    : colors.tint,
              }}
            >
              <Text
                style={{
                  color:
                    form.type === type
                      ? '#ffffff'
                      : colors.navy,
                }}
              >
                {type}
              </Text>
            </Pressable>
          ))}
        </View>

        <Field
          label="Event Date"
          placeholder="YYYY-MM-DD"
          value={form.date}
          onChangeText={(date) =>
            setForm({ ...form, date })
          }
        />

        <Field
          label="Place"
          value={form.place}
          onChangeText={(place) =>
            setForm({ ...form, place })
          }
        />

        <Field
          label="Description"
          multiline
          value={form.description}
          onChangeText={(description) =>
            setForm({ ...form, description })
          }
        />

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text style={s.title}>Members Only</Text>

          <Switch
            value={form.membersOnly}
            onValueChange={(membersOnly) =>
              setForm({ ...form, membersOnly })
            }
          />
        </View>

        <Button
          label={
            busy
              ? 'Saving...'
              : editingId
              ? 'Update Event'
              : 'Create Event'
          }
          onPress={saveEvent}
        />

        {editingId && (
          <Button
            label="Cancel Edit"
            variant="ghost"
            onPress={resetForm}
          />
        )}

      </Card>

      <Text style={s.title}>Manage Events</Text>

      {events.length === 0 && (
        <Text style={s.body}>No events available.</Text>
      )}

      {events.map((event) => (
        <Row
          key={event.eventId}
          title={event.title}
          sub={`${event.type} | ${event.date} | ${event.place}`}
        >

          <SmallButton
            label="Edit"
            onPress={() => editEvent(event)}
          />

          <SmallButton
            label="Delete"
            variant="ghost"
            onPress={() => removeEvent(event)}
          />

        </Row>
      ))}

    </View>
  );
}
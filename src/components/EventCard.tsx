import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import type { EventItem } from '../types';
import { dateDE } from '../utils/format';
import { Card, ArrowCircle, s as u } from './ui';

export default function EventCard({ event, onPress, wide, detailed }: { event: EventItem; onPress?: () => void; wide?: boolean; detailed?: boolean }) {
  return (
    <Pressable onPress={onPress} style={{ flex: wide ? 1 : undefined }}>
      <Card style={s.card}>
        <Image source={event.image} style={s.img} resizeMode="cover" />
        <View style={s.body}>
          <Text style={u.title}>{event.title}</Text>
          {!!(event.startsAt || event.membersOnly) && (
            <Text style={[u.body, { fontSize: 12 }]}>{[event.startsAt && dateDE(event.startsAt), event.membersOnly && 'Members only'].filter(Boolean).join(' · ')}</Text>
          )}
          {detailed && <Text style={[u.body, { marginTop: 4 }]}>{event.blurb}</Text>}
          <View style={{ alignSelf: 'flex-end', marginTop: 8 }}><ArrowCircle /></View>
        </View>
      </Card>
    </Pressable>
  );
}
const s = StyleSheet.create({
  card: { flexDirection: 'row', overflow: 'hidden', minHeight: 98 },
  img: { width: 122, alignSelf: 'stretch' },
  body: { flex: 1, padding: 14, justifyContent: 'space-between' },
});

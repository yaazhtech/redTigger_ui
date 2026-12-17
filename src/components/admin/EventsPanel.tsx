import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Row, SmallButton, ErrorText } from './Row';
import Field from '../Field';
import { Card, Button, s } from '../ui';
import useLoad from '../../hooks/useLoad';
import { backend } from '../../services/backend';
import { errMsg } from '../../utils/errors';
import { dateDE } from '../../utils/format';
import { colors } from '../../constants/theme';

const TYPES = ['Networking', 'Cricket', 'Hackathon'];

export default function EventsPanel() {
  const { data, error, reload } = useLoad(() => backend.listEvents(), []);
  const [f, setF] = useState({ title: '', type: 'Networking', place: 'Wiesbaden', date: '', blurb: '', membersOnly: false });
  const [err, setErr] = useState('');
  const set = <K extends keyof typeof f>(k: K) => (v: (typeof f)[K]) => setF({ ...f, [k]: v });

  const create = async () => {
    setErr('');
    const d = new Date(`${f.date}T18:00:00`);
    if (f.title.trim().length < 3) return setErr('Enter a title');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date) || isNaN(d.getTime())) return setErr('Date format: YYYY-MM-DD');
    try {
      await backend.createEvent({ title: f.title.trim(), type: f.type, place: f.place.trim() || 'Wiesbaden', blurb: f.blurb.trim(), startsAt: d.toISOString(), membersOnly: f.membersOnly });
      setF({ ...f, title: '', date: '', blurb: '' }); reload();
    } catch (e) { setErr(errMsg(e)); }
  };
  const remove = async (id: string) => { setErr(''); try { await backend.deleteEvent(id); reload(); } catch (e) { setErr(errMsg(e)); } };

  return (
    <View style={{ gap: 10 }}>
      <Card style={{ padding: 18, gap: 10 }}>
        <Text style={s.title}>New event</Text>
        <Field label="Title" value={f.title} onChangeText={set('title')} />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {TYPES.map((t) => (
            <Pressable key={t} onPress={() => set('type')(t)} style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: f.type === t ? colors.blue : colors.tint }}>
              <Text style={{ color: f.type === t ? '#fff' : colors.navy, fontWeight: '600', fontSize: 13 }}>{t}</Text>
            </Pressable>
          ))}
        </View>
        <Field label="Date (YYYY-MM-DD)" value={f.date} onChangeText={set('date')} autoCapitalize="none" />
        <Field label="Place" value={f.place} onChangeText={set('place')} />
        <Field label="Description" value={f.blurb} onChangeText={set('blurb')} multiline />
        <Pressable onPress={() => set('membersOnly')(!f.membersOnly)} style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
          <View style={{ width: 20, height: 20, borderRadius: 5, borderWidth: 2, borderColor: colors.blue, backgroundColor: f.membersOnly ? colors.blue : '#fff' }} />
          <Text style={s.body}>Members only</Text>
        </Pressable>
        <ErrorText text={err || error} />
        <Button label="Create event" variant="blue" onPress={create} style={{ alignSelf: 'flex-start' }} />
      </Card>
      {(data ?? []).map((e) => (
        <Row key={e.id} title={e.title} sub={`${dateDE(e.startsAt)} · ${e.place}${e.membersOnly ? ' · members only' : ''}`}>
          <SmallButton label="Delete" variant="ghost" onPress={() => remove(e.id)} />
        </Row>
      ))}
    </View>
  );
}

import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Row, SmallButton, ErrorText } from './Row';
import { s } from '../ui';
import useLoad from '../../hooks/useLoad';
import { backend } from '../../services/backend';
import { errMsg } from '../../utils/errors';
import { dateDE, euro } from '../../utils/format';
import { CATEGORIES, feeFor } from '../../constants/membershipConst';
import type { Application } from '../../types';

const detail = (a: Application) => {
  const d = a.data;
  if (!d) return '';
  if (d.category === 'student') return `${d.university}, enrolled until ${d.enrolledUntil}`;
  if (d.category === 'itProfessional') return `${d.employer}${d.jobTitle ? ` (${d.jobTitle})` : ''}`;
  return d.occupation;
};

/** Statutes § 4 (2): the board decides on admission. Approving creates the member; they then activate their login. */
export default function ApplicationsPanel() {
  const { data, error, reload } = useLoad(() => backend.listApplications(), []);
  const [err, setErr] = useState('');
  const [code, setCode] = useState('');
  const pending = (data ?? []).filter((a) => a.status === 'pending');
  const decide = async (id: string, ok: boolean) => {
    setErr(''); setCode('');
    try {
      const c = await backend.decideApplication(id, ok);
      if (c) setCode(`Activation code for ${id}: ${c}`);
      reload();
    } catch (e) { setErr(errMsg(e)); }
  };
  return (
    <View style={{ gap: 10 }}>
      <ErrorText text={err || error} />
      {!!code && <Text selectable style={s.body}>{code}</Text>}
      {pending.length === 0 && <Text style={s.body}>No open applications.</Text>}
      {pending.map((a) => {
        const cat = CATEGORIES.find((c) => c.key === a.category);
        const fee = cat ? feeFor(cat.key) : null;
        return (
          <Row key={a.id} title={a.fullName} sub={[a.email, `${cat?.label ?? a.category}${fee !== null ? ` · ${fee ? euro(fee) : 'free'}` : ''}`, detail(a), [a.data?.phone, a.city].filter(Boolean).join(' · '), dateDE(a.createdAt)].filter(Boolean).join('\n')}>
            <SmallButton label="Approve" onPress={() => decide(a.id, true)} />
            <SmallButton label="Reject" variant="ghost" onPress={() => decide(a.id, false)} />
          </Row>
        );
      })}
    </View>
  );
}
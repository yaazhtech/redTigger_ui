import React, { useState } from 'react';

import { View, Text } from 'react-native';

import {
  Row,
  SmallButton,
  ErrorText,
} from './Row';

import { s } from '../ui';
import { useAuth } from '../../auth/AuthContext';
import useLoad from '../../hooks/useLoad';
import { backend } from '../../services/backend';
import { errMsg } from '../../utils/errors';
import { FEES } from '../../constants/config';

import type { Role } from '../../types';

export default function MembersPanel() {

  const { user } = useAuth();

  const year = new Date().getFullYear();

  const { data, error, reload } = useLoad(
    () => backend.listProfiles(),
    []
  );

  const [err, setErr] = useState('');

  const members = (data ?? []).filter(
    (p) => p.role !== 'user'
  );

  const run = async (
    fn: () => Promise<void>
  ) => {

    setErr('');

    try {
      await fn();
      await reload();
    } catch (e) {
      setErr(errMsg(e));
    }
  };

  return (
    <View style={{ gap: 10 }}>

      <ErrorText text={err || error} />

      <Text style={s.body}>
        Annual fee: €{FEES.annual}
      </Text>

      {members.map((p) => {

        const paid = p.feePaidYear === year;

        const role: Role =
          p.role === 'admin'
            ? 'member'
            : 'admin';

        return (
          <Row
            key={p.id}
            title={`${p.fullName} · ${p.role}`}
            sub={`${p.email} · ${
              paid
                ? `Fee paid ${year}`
                : `Fee due ${year}`
            }`}
          >

            {!paid && (
              <SmallButton
                label="Mark Fee Paid"
                onPress={() =>
                  run(() =>
                    backend.markFeePaid(p.id, year)
                  )
                }
              />
            )}

            {p.id !== user?.id && (
              <SmallButton
                label={
                  p.role === 'admin'
                    ? 'Remove Admin'
                    : 'Make Admin'
                }
                variant="ghost"
                onPress={() =>
                  run(() =>
                    backend.setRole(p.id, role)
                  )
                }
              />
            )}

          </Row>
        );
      })}

    </View>
  );
}
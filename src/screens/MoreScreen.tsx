import useGo from '../hooks/useGo';
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import type { AppRoute } from '../types';
import { Card, ArrowCircle, SectionTitle, s } from '../components/ui';

const ITEMS: [string, AppRoute][] = [['About us', 'About'], ['Tech Network', 'TechNetwork'], ['Contact', 'Contact'], ['Statutes & board', 'Legal']];

export default function MoreScreen() {
  const go = useGo();
  return (
    <ScreenLayout>
      <SectionTitle title="More" />
      <View style={{ gap: 10 }}>
        {ITEMS.map(([l, r]) => (
          <Pressable key={r} onPress={() => go(r)}>
            <Card style={{ padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={s.title}>{l}</Text><ArrowCircle size={26} />
            </Card>
          </Pressable>
        ))}
      </View>
    </ScreenLayout>
  );
}

import React, { type ReactNode } from 'react';
import { Text } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import { Card, SectionTitle, Bullets, Button, s } from '../components/ui';

// Shared template for the simple content screens (About, Tech Network, Cricket).
type Props = { title: string; intro: string; activities: string[]; cta?: string; onCta?: () => void; extra?: ReactNode };
export default function InfoScreen({ title, intro, activities, cta, onCta, extra }: Props) {
  return (
    <ScreenLayout>
      <SectionTitle title={title} />
      <Card style={{ padding: 22, gap: 8 }}>
        <Text style={s.body}>{intro}</Text>
        <Text style={[s.title, { marginTop: 10 }]}>What we do</Text>
        <Bullets items={activities} />
        {extra}
        {cta && <Button label={cta} onPress={onCta} variant="blue" style={{ alignSelf: 'flex-start', marginTop: 16 }} />}
      </Card>
    </ScreenLayout>
  );
}

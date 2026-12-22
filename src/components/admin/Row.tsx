import React, { type ReactNode } from 'react';
import { View, Text } from 'react-native';
import { Card, Button, s } from '../ui';

export function Row({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <Card style={{ padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <View style={{ flex: 1, minWidth: 180 }}>
        <Text style={s.title}>{title}</Text>
        {!!sub && <Text style={s.body}>{sub}</Text>}
      </View>
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>{children}</View>
    </Card>
  );
}
export const SmallButton = ({ label, onPress, variant = 'blue' }: { label: string; onPress: () => void; variant?: 'navy' | 'blue' | 'ghost' }) => (
  <Button label={label} onPress={onPress} variant={variant} arrow={false} style={{ paddingVertical: 8, paddingHorizontal: 14 }} />
);
export const ErrorText = ({ text }: { text: string }) => (text ? <Text style={{ color: '#d33', fontSize: 13, marginBottom: 8 }}>{text}</Text> : null);

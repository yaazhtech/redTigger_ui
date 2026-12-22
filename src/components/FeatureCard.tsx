import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
type IconName = React.ComponentProps<typeof Icon>['name'];
import { Card, ArrowCircle, Link, s as u } from './ui';
import useLayout from '../hooks/useLayout';
import type { Feature } from '../types';
import { colors } from '../constants/theme';

export default function FeatureCard({ item, onPress, wide }: { item: Feature; onPress: () => void; wide?: boolean }) {
  const { phone } = useLayout();
  return (
    <Pressable onPress={onPress} style={{ flex: wide ? 1 : undefined }}>
      <Card style={[s.card, { padding: phone ? 12 : 22 }]}>
        <View style={[s.ico, phone && { width: 44, height: 44, borderRadius: 22 }]}>
          <Icon name={item.icon as IconName} size={phone ? 24 : 32} color={colors.navy} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[u.title, phone && { fontSize: 15 }]}>{item.title}</Text>
          {!phone && <Text style={[u.body, { marginVertical: 4 }]}>{item.text}</Text>}
          {!phone && <Link label="Learn More" onPress={onPress} />}
        </View>
        {phone && <ArrowCircle size={26} />}
      </Card>
    </Pressable>
  );
}
const s = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  ico: { width: 62, height: 62, borderRadius: 31, backgroundColor: colors.tint, alignItems: 'center', justifyContent: 'center' },
});

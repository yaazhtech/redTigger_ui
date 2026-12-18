import React from 'react';
import { View, Text, Pressable, Linking, StyleSheet } from 'react-native';
import useGo from '../hooks/useGo';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import Brand from './Brand';
import useLayout from '../hooks/useLayout';
import { ASSOCIATION as A } from '../constants/config';
import { colors, maxWidth } from '../constants/theme';

type IconName = React.ComponentProps<typeof Icon>['name'];
const SOCIAL: [IconName, string][] = [['linkedin', 'linkedin'], ['youtube', 'youtube'], ['twitter', 'x'], ['instagram', 'instagram']];

export default function Footer() {
  const { phone } = useLayout();
  const go = useGo();
  return (
    <View style={{ backgroundColor: colors.navy, marginTop: 34 }}>
      <View style={[s.row, phone && { flexDirection: 'column', alignItems: 'flex-start', gap: 14, paddingVertical: 20 }]}>
        <Brand small />
        <Text style={[s.tag, phone && { borderLeftWidth: 0, paddingLeft: 0 }]}>{A.tagline}</Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {SOCIAL.map(([icon, key]) => (
            <Pressable key={key} accessibilityLabel={key} style={s.soc} onPress={() => A.social[key] && Linking.openURL(A.social[key])}>
              <Icon name={icon} size={18} color="#fff" />
            </Pressable>
          ))}
        </View>
        <View style={s.loc}><Icon name="map-marker" size={18} color="#fff" /><Text style={s.locText}>{A.seat}</Text></View>
      </View>
      <Pressable onPress={() => go('Legal')} style={s.legalBar}>
        <Text style={s.legal}>{A.name} ({A.status}) · Non-profit association · Statutes & legal info</Text>
      </Pressable>
    </View>
  );
}
const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 24, minHeight: 84, justifyContent: 'space-between', maxWidth, width: '100%', alignSelf: 'center', paddingHorizontal: 20 },
  tag: { color: '#fff', fontSize: 14, borderLeftWidth: 1, borderLeftColor: '#ffffff44', paddingLeft: 24 },
  soc: { width: 34, height: 34, borderRadius: 8, backgroundColor: '#ffffff22', alignItems: 'center', justifyContent: 'center' },
  loc: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  locText: { color: '#fff', fontSize: 14, fontWeight: '500' },
  legalBar: { backgroundColor: '#730b0b', padding: 10 },
  legal: { color: '#f3f4f5', fontSize: 12, textAlign: 'center' },
});

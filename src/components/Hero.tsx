import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from './ui';
import useLayout from '../hooks/useLayout';
import { colors, maxWidth } from '../constants/theme';

const hero = require('../../assets/images/hero.png');

export default function Hero({ onExplore, onJoin }: { onExplore: () => void; onJoin: () => void }) {
  const { phone, wide } = useLayout();
  return (
    <LinearGradient colors={phone ? ['#fff', '#fff4f2'] : ['#fff8f7', '#ffdfdf', '#efd2cd']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0.2 }} style={{ overflow: 'hidden' }}>
      <View style={[s.inner, { paddingHorizontal: phone ? 16 : 24 }, wide ? s.rowWide : { minHeight: phone ? 250 : 340 }]}>
        <View style={[{ zIndex: 2, paddingVertical: phone ? 22 : 36 }, wide && { flex: 1.05 }]}>
          <Text style={[s.h1, phone && { fontSize: 34, lineHeight: 38 }]}>Connect.{'\n'}Collaborate. <Text style={{ color: colors.blue2 }}>Grow.</Text></Text>
          {!phone && <View style={s.bar} />}
          <Text style={[s.lead, phone && { fontSize: 15, maxWidth: 200, lineHeight: 20 }]}>A vibrant community for Technology, Business and Sports.</Text>
          <View style={{ flexDirection: 'row', gap: 14, flexWrap: 'wrap' }}>
            <Button label="Explore Events" onPress={onExplore} style={phone && { paddingVertical: 11, paddingHorizontal: 18 }} />
            {!phone && <Button label="Become a Member" variant="ghost" arrow={false} onPress={onJoin} />}
          </View>
        </View>
        {wide ? (
          <Image source={hero} resizeMode="cover" style={{ flex: 1, height: 400, borderTopLeftRadius: 260, borderBottomLeftRadius: 90 }} />
        ) : (
          <>
            <Image source={hero} resizeMode="cover" style={[s.bg, { width: phone ? '62%' : '55%' }]} />
            {phone && <LinearGradient colors={['#fff', '#ffffff00']} start={{ x: 0.35, y: 0 }} end={{ x: 0.75, y: 0 }} style={StyleSheet.absoluteFill} pointerEvents="none" />}
          </>
        )}
      </View>
    </LinearGradient>
  );
}
const s = StyleSheet.create({
  inner: { maxWidth, width: '100%', alignSelf: 'center' },
  rowWide: { flexDirection: 'row', alignItems: 'center', minHeight: 420 },
  h1: { color: colors.navy, fontSize: 62, lineHeight: 66, fontWeight: '800', letterSpacing: -1 },
  bar: { width: 44, height: 3, backgroundColor: colors.blue, marginTop: 14 },
  lead: { color: colors.ink, fontSize: 21, lineHeight: 29, maxWidth: 420, marginTop: 14, marginBottom: 26 },
  bg: { position: 'absolute', right: 0, top: 0, bottom: 0 },
});

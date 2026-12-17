import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Brand({ small }: { small?: boolean }) {
  const logoHeight = small ? 54 : 64;
  return (
    <View style={s.row}>
      <Image
        source={require('../../assets/images/logo.png')}
        style={{ width: logoHeight * (64 / 56), height: logoHeight }}
        resizeMode="contain"
      />
      <View style={s.text}>
        <Text style={[s.name, small && { fontSize: 18 }]}>Red Tigers</Text>
        <Text style={s.sub}>Tech & Sports Network</Text>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  text: { borderLeftWidth: 1, borderLeftColor: '#ffffff55', paddingLeft: 12 },
  name: { color: '#fff', fontSize: 21, fontWeight: '700' },
  sub: { color: '#fff', fontSize: 12.5, fontWeight: '500' },
});

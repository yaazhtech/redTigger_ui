import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { Button } from './ui';
import useLayout from '../hooks/useLayout';
import { colors } from '../constants/theme';

export default function JoinBanner({ onPress }: { onPress: () => void }) {
  const { phone } = useLayout();
  return (
    <LinearGradient colors={['#730b0b', colors.navy]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.band}>
      <Image source={require('../../assets/images/crowd.png')} resizeMode="cover" style={s.crowd} />
      <View style={[s.in, phone && { flexDirection: 'column', alignItems: 'flex-start' }]}>
        <Icon name="account-group" size={46} color="#f8f8f8" />
        <View style={{ flex: 1 }}>
          <Text style={s.title}>Join Our Growing Community</Text>
          <Text style={s.text}>Be a part of Red Tigers and grow together.</Text>
        </View>
        <Button label="Become a Member" variant="blue" onPress={onPress} style={phone && { alignSelf: 'stretch', justifyContent: 'center' }} />
      </View>
      <View style={{ height: 4, backgroundColor: colors.blue }} />
    </LinearGradient>
  );
}
const s = StyleSheet.create({
  band: { borderRadius: 14, overflow: 'hidden' },
  crowd: { position: 'absolute', right: 0, bottom: 0, width: '45%', height: '100%', opacity: 0.35 },
  in: { flexDirection: 'row', alignItems: 'center', gap: 18, padding: 22 },
  title: { color: '#fff', fontSize: 21, fontWeight: '700' },
  text: { color: '#ffffffe6', fontSize: 14, marginTop: 2 },
});

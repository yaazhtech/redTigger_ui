import React from 'react';
import { View, Text, Pressable, StyleSheet, type StyleProp, type ViewStyle, type ViewProps } from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { colors, shadow } from '../constants/theme';

type ButtonProps = { label: string; onPress?: () => void; variant?: 'navy' | 'blue' | 'ghost'; arrow?: boolean; style?: StyleProp<ViewStyle> };
export function Button({ label, onPress, variant = 'navy', arrow = true, style }: ButtonProps) {
  const bg = { navy: colors.navy, blue: colors.blue, ghost: 'transparent' }[variant];
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => [s.btn, { backgroundColor: bg, opacity: pressed ? 0.85 : 1 }, variant === 'ghost' && s.ghost, style]}>
      <Text style={[s.btnText, variant === 'ghost' && { color: colors.navy }]}>{label}</Text>
      {arrow && <Icon name="arrow-right" size={18} color="#fff" />}
    </Pressable>
  );
}
export function Link({ label, onPress }: { label: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={s.link}>
      <Text style={s.linkText}>{label}</Text>
      <Icon name="arrow-right" size={16} color={colors.blue} />
    </Pressable>
  );
}
export function ArrowCircle({ size = 30 }: { size?: number }) {
  return (
    <View style={[s.circle, { width: size, height: size, borderRadius: size / 2 }]}>
      <Icon name="arrow-right" size={size * 0.55} color={colors.blue} />
    </View>
  );
}
export const Card = ({ style, ...p }: ViewProps) => <View {...p} style={[s.card, shadow, style]} />;
export function SectionTitle({ title, onAll }: { title: string; onAll?: () => void }) {
  return (
    <View style={s.secHead}>
      <View><Text style={s.secTitle}>{title}</Text><View style={s.secBar} /></View>
      {onAll && <Link label="View All" onPress={onAll} />}
    </View>
  );
}
export const Bullets = ({ items }: { items: string[] }) => (
  <View style={{ gap: 6, marginTop: 6 }}>
    {items.map((t) => <Text key={t} style={s.body}>•  {t}</Text>)}
  </View>
);
export const s = StyleSheet.create({
  btn: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 999, paddingVertical: 13, paddingHorizontal: 26 },
  ghost: { borderWidth: 1.5, borderColor: colors.navy },
  btnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  link: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  linkText: { color: colors.blue, fontSize: 14, fontWeight: '600' },
  circle: { backgroundColor: colors.tint, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 14 },
  secHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 },
  secTitle: { color: colors.navy2, fontSize: 28, fontWeight: '800' },
  secBar: { width: 32, height: 3, backgroundColor: colors.blue, marginTop: 6 },
  body: { color: colors.muted, fontSize: 14, lineHeight: 21 },
  title: { color: colors.ink, fontSize: 17, fontWeight: '700' },
});

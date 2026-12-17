import React from 'react';
import { View, Text, TextInput, StyleSheet, type TextInputProps } from 'react-native';
import { colors } from '../constants/theme';

type Props = TextInputProps & { label: string; error?: string };
export default function Field({ label, error, multiline, ...p }: Props) {
  return (
    <View>
      <Text style={s.label}>{label}</Text>
      <TextInput {...p} multiline={multiline} placeholderTextColor="#8a96b8"
        style={[s.input, multiline && { height: 90, textAlignVertical: 'top' }, !!error && { borderColor: '#d33' }]} />
      {!!error && <Text style={s.err}>{error}</Text>}
    </View>
  );
}
const s = StyleSheet.create({
  label: { color: colors.ink, fontSize: 13, fontWeight: '600', marginBottom: 4 },
  input: { borderWidth: 1, borderColor: colors.line, borderRadius: 10, padding: 12, fontSize: 15, color: colors.ink, backgroundColor: '#fafcff' },
  err: { color: '#d33', fontSize: 12, marginTop: 3 },
});

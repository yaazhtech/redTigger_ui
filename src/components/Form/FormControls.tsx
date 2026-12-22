import React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, type TextInputProps } from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import useLayout from '../../hooks/useLayout';
import { colors } from '../../constants/theme';

export function Field({ label, error, hint, multiline, ...p }: TextInputProps & { label: string; error?: string; hint?: string }) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput {...p} multiline={multiline} placeholderTextColor="#8a96b8" accessibilityLabel={label}
        style={[s.input, multiline && { height: 90, textAlignVertical: 'top' }, !!error && { borderColor: '#d33' }]} />
      {!!hint && !error && <Text style={s.hint}>{hint}</Text>}
      {!!error && <Text style={s.err}>{error}</Text>}
    </View>
  );
}

type Opt<T extends string> = { key: T; label: string; hint?: string };
export function ChipGroup<T extends string>({ label, options, value, onChange, error }: { label?: string; options: Opt<T>[]; value: T; onChange: (v: T) => void; error?: string }) {
  return (
    <View>
      {!!label && <Text style={s.label}>{label}</Text>}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {options.map((o) => {
          const on = o.key === value;
          return (
            <Pressable key={o.key} accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => onChange(o.key)}
              style={[s.chip, on && { backgroundColor: colors.blue, borderColor: colors.blue }]}>
              <Text style={[s.chipText, on && { color: '#fff' }]}>{o.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {!!error && <Text style={s.err}>{error}</Text>}
    </View>
  );
}

export function CheckRow({ label, value, onChange, error }: { label: string; value: boolean; onChange: (v: boolean) => void; error?: string }) {
  return (
    <View>
      <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: value }} onPress={() => onChange(!value)} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
        <View style={[s.box, value && { backgroundColor: colors.blue }, !!error && { borderColor: '#d33' }]}>
          {value && <Icon name="check" size={16} color="#fff" />}
        </View>
        <Text style={[s.body, { flex: 1 }]}>{label}</Text>
      </Pressable>
      {!!error && <Text style={[s.err, { marginLeft: 32 }]}>{error}</Text>}
    </View>
  );
}

/** Two fields side by side on wide screens, stacked on phones. */
export function Pair({ children }: { children: React.ReactNode }) {
  const { phone } = useLayout();
  return <View style={{ flexDirection: phone ? 'column' : 'row', gap: 12 }}>{children}</View>;
}

export const FormSection = ({ title }: { title: string }) => <Text style={s.section}>{title}</Text>;

const s = StyleSheet.create({
  label: { color: colors.ink, fontSize: 13, fontWeight: '600', marginBottom: 4 },
  input: { borderWidth: 1, borderColor: colors.line, borderRadius: 10, padding: 12, fontSize: 15, color: colors.ink, backgroundColor: '#fafcff' },
  hint: { color: colors.muted, fontSize: 12, marginTop: 3 },
  err: { color: '#d33', fontSize: 12, marginTop: 3 },
  chip: { borderWidth: 1.5, borderColor: colors.line, backgroundColor: '#fff', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  chipText: { color: colors.navy, fontSize: 13, fontWeight: '600' },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: colors.blue, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  body: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  section: { color: colors.navy2, fontSize: 18, fontWeight: '800', marginTop: 10 },
});
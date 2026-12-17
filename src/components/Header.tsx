import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import Brand from './Brand';
import { Button } from './ui';
import useLayout from '../hooks/useLayout';
import useNavItems from '../hooks/useNavItems';
import { useAuth } from '../auth/AuthContext';
import { hasRole } from '../auth/permissions';
import useGo from '../hooks/useGo';
import type { AppRoute } from '../types';
import { colors, maxWidth } from '../constants/theme';

export default function Header() {
  const { name } = useRoute();
  const { wide, phone } = useLayout();
  const items = useNavItems();
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const navigate = useGo();
  const go = (r: AppRoute) => { setOpen(false); navigate(r); };

  return (
    <View style={[s.header, { paddingTop: insets.top }]}>
      <View style={[s.row, { paddingHorizontal: phone ? 16 : 24 }]}>
        <Pressable onPress={() => go('Home')}><Brand small={phone} /></Pressable>
        {wide ? (
          <View style={s.menu}>
            {items.map((n) => (
              <Pressable key={n.route} onPress={() => go(n.route)}>
                <Text style={[s.item, name === n.route && s.on]}>{n.label}</Text>
              </Pressable>
            ))}
            {hasRole(user, 'member') && <Button label="Log in" variant="blue" onPress={() => go('Login')} style={{ paddingVertical: 10, paddingHorizontal: 20 }} />}
          </View>
        ) : (
          <Pressable accessibilityLabel="Menu" onPress={() => setOpen(!open)} hitSlop={10}>
            <Icon name={open ? 'close' : 'menu'} size={30} color="#fff" />
          </Pressable>
        )}
      </View>
      {open && !wide && (
        <View style={s.drop}>
          {items.map((n) => (
            <Pressable key={n.route} onPress={() => go(n.route)} style={s.dropItem}><Text style={s.dropText}>{n.label}</Text></Pressable>
          ))}
        </View>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  header: { backgroundColor: colors.navy, zIndex: 10 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 72, maxWidth, width: '100%', alignSelf: 'center' },
  menu: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  item: { color: '#fff', fontSize: 14, fontWeight: '500', paddingVertical: 6 },
  on: { color: '#4da3ff', borderBottomWidth: 2, borderBottomColor: '#4da3ff' },
  drop: { paddingHorizontal: 20, paddingBottom: 12 },
  dropItem: { paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: '#ffffff1f' },
  dropText: { color: '#fff', fontSize: 16, fontWeight: '500' },
});

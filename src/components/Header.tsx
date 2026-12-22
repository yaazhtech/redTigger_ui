import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Modal,
} from 'react-native';

import { useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

import Brand from './Brand';
import useLayout from '../hooks/useLayout';
import useNavItems from '../hooks/useNavItems';
import { useAuth } from '../auth/AuthContext';
import { hasRole } from '../auth/permissions';
import useGo from '../hooks/useGo';

import type { AppRoute } from '../types';
import { colors, maxWidth } from '../constants/theme';

type IconName = React.ComponentProps<typeof Icon>['name'];

export default function Header() {
  const { name } = useRoute();
  const { wide, phone } = useLayout();
  const items = useNavItems();
  const { user, loading, signOut } = useAuth();
  const insets = useSafeAreaInsets();

  const [accountOpen, setAccountOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const navigate = useGo();

  const go = (route: AppRoute) => {
    setAccountOpen(false);
    setNavOpen(false);
    navigate(route);
  };

  const logout = async () => {
    if (busy) return;

    setBusy(true);

    try {
      await signOut();
      setAccountOpen(false);
      navigate('Home');
    } finally {
      setBusy(false);
    }
  };

  const accountItems: {
    label: string;
    icon: IconName;
    route: AppRoute;
  }[] = user
    ? [
        {
          label: 'My account',
          icon: 'account-outline',
          route: 'Account',
        },

        ...(hasRole(user, 'member')
          ? [
              {
                label: 'Member area',
                icon: 'account-group-outline' as IconName,
                route: 'MemberArea' as AppRoute,
              },
            ]
          : []),

        ...(hasRole(user, 'admin')
          ? [
              {
                label: 'Admin',
                icon: 'shield-account-outline' as IconName,
                route: 'Admin' as AppRoute,
              },
            ]
          : []),

        ...(!hasRole(user, 'member')
          ? [
              {
                label: 'Membership',
                icon: 'account-plus-outline' as IconName,
                route: 'Membership' as AppRoute,
              },
            ]
          : []),
      ]
    : [
        {
          label: 'Log in',
          icon: 'login',
          route: 'Login',
        },
        {
          label: 'Join us',
          icon: 'account-plus-outline',
          route: 'Membership',
        },
      ];

  return (
    <View
      style={[
        s.header,
        { paddingTop: insets.top },
      ]}
    >
      <View
        style={[
          s.row,
          { paddingHorizontal: phone ? 16 : 24 },
        ]}
      >
        <Pressable
          accessibilityLabel="Home"
          onPress={() => go('Home')}
        >
          <Brand small={phone} />
        </Pressable>

        <View style={s.actions}>
          {wide &&
            items.map(n => (
              <Pressable
                key={n.route}
                onPress={() => go(n.route)}
              >
                <Text
                  style={[
                    s.item,
                    name === n.route && s.on,
                  ]}
                >
                  {n.label}
                </Text>
              </Pressable>
            ))}

          {!wide && (
            <Pressable
              accessibilityLabel="Navigation menu"
              onPress={() => setNavOpen(true)}
              hitSlop={8}
            >
              <Icon
                name="menu"
                size={28}
                color="#fff"
              />
            </Pressable>
          )}

          {!loading && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Account menu"
              onPress={() => setAccountOpen(true)}
              style={s.avatar}
            >
              <Icon
                name={
                  user
                    ? 'account-circle'
                    : 'account-circle-outline'
                }
                size={32}
                color="#fff"
              />
            </Pressable>
          )}
        </View>
      </View>

      {/* Mobile navigation menu */}

      <Modal
        visible={navOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setNavOpen(false)}
      >
        <Pressable
          style={s.overlay}
          onPress={() => setNavOpen(false)}
        >
          <View
            style={[
              s.panel,
              { marginTop: insets.top + 70 },
            ]}
          >
            {items.map(n => (
              <Pressable
                key={n.route}
                style={s.option}
                onPress={() => go(n.route)}
              >
                <Text style={s.optionText}>
                  {n.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* Profile menu */}

      <Modal
        visible={accountOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setAccountOpen(false)}
      >
        <Pressable
          style={s.overlay}
          onPress={() => setAccountOpen(false)}
        >
          <View
            style={[
              s.panel,
              { marginTop: insets.top + 70 },
            ]}
          >
            {user && (
              <Text style={s.name}>
                {user.fullName || user.email}
              </Text>
            )}

            {accountItems.map(n => (
              <Pressable
                key={n.route}
                style={s.option}
                onPress={() => go(n.route)}
              >
                <Icon
                  name={n.icon}
                  size={22}
                  color={colors.navy}
                />

                <Text style={s.optionText}>
                  {n.label}
                </Text>
              </Pressable>
            ))}

            {user && (
              <Pressable
                disabled={busy}
                style={s.option}
                onPress={() => {
                  void logout().catch(() => {});
                }}
              >
                <Icon
                  name="logout"
                  size={22}
                  color={colors.navy}
                />

                <Text style={s.optionText}>
                  Log out
                </Text>
              </Pressable>
            )}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  header: {
    backgroundColor: colors.navy,
    flexShrink: 0,
    zIndex: 10,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 72,
    maxWidth,
    width: '100%',
    alignSelf: 'center',
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },

  item: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    paddingVertical: 6,
  },

  on: {
    borderBottomWidth: 2,
    borderBottomColor: '#fff',
  },

  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 44,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    alignItems: 'flex-end',
  },

  panel: {
    width: 240,
    maxWidth: '90%',
    marginRight: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 8,
    elevation: 8,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 13,
  },

  optionText: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '500',
  },

  name: {
    color: colors.muted,
    fontSize: 13,
    padding: 12,
  },
});
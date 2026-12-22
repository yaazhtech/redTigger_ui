import React, { type ReactNode } from 'react';
import { View, ScrollView } from 'react-native';

import Header from './Header';
import Footer from './Footer';
import useLayout from '../hooks/useLayout';
import { colors, maxWidth } from '../constants/theme';

export default function ScreenLayout({
  children,
  bare,
}: {
  children: ReactNode;
  bare?: boolean;
}) {
  const { phone } = useLayout();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bg,
      }}
    >
      <Header />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          flexGrow: 1,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {bare ? (
          children
        ) : (
          <View
            style={{
              flex: 1,
              maxWidth,
              width: '100%',
              alignSelf: 'center',
              paddingHorizontal: phone ? 16 : 24,
              paddingTop: 26,
            }}
          >
            {children}
          </View>
        )}
      </ScrollView>

      <Footer />
    </View>
  );
}
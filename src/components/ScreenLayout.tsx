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
        {/* PAGE CONTENT */}
        {bare ? (
          children
        ) : (
          <View
            style={{
              flexGrow: 1,
              maxWidth,
              width: '100%',
              alignSelf: 'center',
              paddingHorizontal: phone ? 16 : 24,
              paddingTop: phone ? 16 : 26,
              paddingBottom: phone ? 12 : 20,
            }}
          >
            {children}
          </View>
        )}

        {/* DYNAMIC FOOTER */}
        <Footer />

      </ScrollView>
    </View>
  );
}
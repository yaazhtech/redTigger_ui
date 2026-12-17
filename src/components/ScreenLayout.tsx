import React, { type ReactNode } from 'react';
import { View, ScrollView } from 'react-native';
import Header from './Header';
import Footer from './Footer';
import useLayout from '../hooks/useLayout';
import { colors, maxWidth } from '../constants/theme';

// Wraps every screen: header + scroll area + footer. `bare` lets a screen draw full-width sections (hero).
export default function ScreenLayout({ children, bare }: { children: ReactNode; bare?: boolean }) {
  const { phone } = useLayout();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header />
      <ScrollView contentContainerStyle={{ paddingBottom: phone ? 24 : 0 }} showsVerticalScrollIndicator={false}>
        {bare ? children : (
          <View style={{ maxWidth, width: '100%', alignSelf: 'center', paddingHorizontal: phone ? 16 : 24, paddingTop: 26 }}>{children}</View>
        )}
        <Footer />
      </ScrollView>
    </View>
  );
}

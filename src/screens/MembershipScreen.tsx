import React from 'react';
import { Text, View } from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import MembershipApplicationForm from '../components/Form/MembershipApplicationForm';
import { Card, SectionTitle, Bullets, Button, s } from '../components/ui';
import { useAuth } from '../auth/AuthContext';
import useGo from '../hooks/useGo';
import { euro } from '../utils/format';
import { FEES } from '../constants/config';
import { STUDENT_FEE } from '../constants/membershipConst';
import { MEMBERSHIP_POINTS } from '../data/content';
import { colors } from '../constants/theme';

export default function MembershipScreen() {
  const { user } = useAuth();
  const go = useGo();
  return (
    <ScreenLayout>
      <SectionTitle title="Join Us" />
      <View style={{ gap: 16 }}>
        <Card style={{ padding: 22, gap: 6 }}>
          <Text style={{ color: colors.navy2, fontSize: 32, fontWeight: '800' }}>
            {euro(FEES.annual)} <Text style={{ color: colors.muted, fontSize: 14, fontWeight: '500' }}>per year · no admission fee</Text>
          </Text>
          <Text style={[s.body, { fontWeight: '700' }]}>Students: {euro(STUDENT_FEE)} (free)</Text>
          <Text style={s.body}>The full annual fee is payable even if you join during the year. It is due within {FEES.dueDays / 7} weeks after admission, then by 31 January each year.</Text>
          <Bullets items={MEMBERSHIP_POINTS} />
          {!user && <Text style={[s.body, { marginTop: 6 }]}>How it works: 1. Apply here · 2. The board decides · 3. Activate your account and log in.</Text>}
        </Card>
        {user ? (
          <Card style={{ padding: 22, gap: 8 }}>
            <Text style={s.title}>You are already a member</Text>
            <Button label="Open member area" variant="blue" onPress={() => go('MemberArea')} style={{ alignSelf: 'flex-start' }} />
          </Card>
        ) : (
         <MembershipApplicationForm />
        )}
      </View>
    </ScreenLayout>
  );
}
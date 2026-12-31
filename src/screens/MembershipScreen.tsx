import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

import ScreenLayout from '../components/ScreenLayout';
import MembershipApplicationForm from '../components/Form/MembershipApplicationForm';

import {
  Card,
  SectionTitle,
  Bullets,
  Button,
  s,
} from '../components/ui';

import { useAuth } from '../auth/AuthContext';
import useGo from '../hooks/useGo';

//import { MEMBERSHIP_POINTS } from '../data/content';
import { colors } from '../constants/theme';

export default function MembershipScreen() {
  const { user, loading } = useAuth();
  const go = useGo();

  const isActiveMember =
    user?.membershipStatus === 'active';

  const isPending =
    user?.membershipStatus === 'pending';

  if (loading) {
    return (
      <ScreenLayout>
        <ActivityIndicator
          size="large"
          color={colors.navy}
        />

        <Text style={s.body}>
          Loading membership...
        </Text>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout>
      <SectionTitle title="Become a Member" />

      <View style={{ gap: 16 }}>

        <Card style={{ padding: 22, gap: 10 }}>

          <Text
            style={{
              color: colors.navy2,
              fontSize: 32,
              fontWeight: '800',
            }}
          >
            Free Membership
          </Text>

          <Text style={s.body}>
            Join the Red Tigers Tech & Sports Network
            at no cost.
          </Text>

          <Text style={s.body}>
            Membership is free for students,
            IT professionals and all other categories.
          </Text>

          {/* <Bullets items={MEMBERSHIP_POINTS} /> */}

        </Card>

        {isActiveMember ? (

          <Card style={{ padding: 22, gap: 12 }}>

            <Text style={s.title}>
              You are already a member
            </Text>

            <Button
              label="Open member area"
              variant="blue"
              onPress={() => go('MemberArea')}
            />

          </Card>

        ) : isPending ? (

          <Card style={{ padding: 22, gap: 12 }}>

            <Text style={s.title}>
              Application under review
            </Text>

            <Text style={s.body}>
              Your membership application is
              waiting for board approval.
            </Text>

          </Card>

        ) : (

          <MembershipApplicationForm />

        )}

      </View>
    </ScreenLayout>
  );
}
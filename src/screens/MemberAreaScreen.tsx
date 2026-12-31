import React from 'react';
import { View, Text } from 'react-native';

import ScreenLayout from '../components/ScreenLayout';
import EventCard from '../components/EventCard';
import RoleBadge from '../components/RoleBadge';
import RequireRole from '../auth/RequireRole';

import { useAuth } from '../auth/AuthContext';
import { Card, SectionTitle, Bullets, s } from '../components/ui';

import useLoad from '../hooks/useLoad';
import { backend } from '../services/backend';
import { toEventItem } from '../utils/events';

function Content() {
  const { user } = useAuth();

  const { data } = useLoad(
    () => backend.listEvents(),
    [user?.id]
  );

  if (!user) return null;

  const mine = (data ?? [])
    .filter((e) => e.membersOnly)
    .map(toEventItem);

  return (
    <ScreenLayout>
      <SectionTitle title="Member Area" />

      <View style={{ gap: 16 }}>

        {/* Welcome Section */}
        <Card style={{ padding: 22, gap: 10 }}>
          <Text style={s.title}>
            Welcome, {user.fullName || user.email}
          </Text>

          <RoleBadge role={user.role} />

          <Text style={s.body}>
            Welcome to the Red Tigers Tech & Sports Network.
            Stay connected with our community, explore
            association activities and participate in
            members-only events.
          </Text>
        </Card>

        {/* Membership Information */}
        <Card style={{ padding: 22, gap: 10 }}>
          <Text style={s.title}>
            Your Membership
          </Text>

          <Text style={s.body}>
            Association: Red Tigers Tech & Sports Network
          </Text>

          <Text style={s.body}>
            Location: Wiesbaden, Germany
          </Text>

          <Text style={s.body}>
            Membership Status: {user.membershipStatus}
          </Text>
        </Card>

        {/* Member Rights */}
        <Card style={{ padding: 22, gap: 10 }}>
          <Text style={s.title}>
            Your Rights as a Member
          </Text>

          <Bullets
            items={[
              "Participate in the members' meeting.",
              "Exercise your voting rights.",
              "Elect the board and the cash auditor.",
              "Participate in the approval of the annual report.",
              "Grant a written proxy according to the association's statutes.",
              "Participate through video conference or postal voting when permitted by the board.",
            ]}
          />
        </Card>

        {/* Community Activities */}
        <Card style={{ padding: 22, gap: 10 }}>
          <Text style={s.title}>
            Community Activities
          </Text>

          <Text style={s.body}>
            Participate in the activities of Red Tigers
            and connect with the association's community.
          </Text>

          <Bullets
            items={[
              'Technology and professional networking',
              'Exchange of project and product ideas',
              'Cricket training and sporting activities',
              'Professional workshops and meetups',
              'Entrepreneur and community meetings',
            ]}
          />
        </Card>

        {/* Members-only Events */}
        <Card style={{ padding: 22, gap: 10 }}>
          <Text style={s.title}>
            Members-only Events
          </Text>

          <Text style={s.body}>
            Explore upcoming activities reserved for
            Red Tigers members.
          </Text>

          {mine.length === 0 ? (
            <Text style={s.body}>
              No members-only events are currently
              scheduled. Upcoming activities will be
              announced here.
            </Text>
          ) : (
            mine.map((e) => (
              <EventCard
                key={e.id}
                event={e}
                detailed
              />
            ))
          )}
        </Card>

      </View>
    </ScreenLayout>
  );
}

export default function MemberAreaScreen() {
  return (
    <RequireRole min="member">
      <Content />
    </RequireRole>
  );
}
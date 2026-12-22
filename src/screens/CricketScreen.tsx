import React from 'react';
import { Text, Linking } from 'react-native';

import ScreenLayout from '../components/ScreenLayout';
import { Card, SectionTitle, Link, s } from '../components/ui';

export default function CricketScreen() {

  const CRICKET_CONTENT = {
    title: 'Red Tigers Cricket',

    subtitle: 'Cricket, Teamwork and Community',

    description:
      'The cricket community of Red Tigers brings together cricket enthusiasts, professionals and members through sporting activities that encourage teamwork, sportsmanship and community engagement.',

    purpose:
      'Through cricket training, friendly matches and tournaments, Red Tigers aims to create opportunities for members to participate in sports and strengthen community relationships.',

    activities: [
      {
        title: 'Cricket Training',
        description:
          'Organize cricket training sessions to support skill development, teamwork and regular sporting participation.',
      },
      {
        title: 'Friendly Matches',
        description:
          'Bring players and cricket communities together through friendly matches that promote sportsmanship and team spirit.',
      },
      {
        title: 'Cricket Tournaments',
        description:
          'Organize and participate in cricket tournaments to encourage competitive sports and community involvement.',
      },
      {
        title: 'Community Participation',
        description:
          'Create opportunities for members and cricket enthusiasts to connect through sporting activities.',
      },
      {
        title: 'Sports Association Cooperation',
        description:
          'Encourage cooperation with sports associations, including HCV, and other relevant sporting organizations.',
      },
    ],

    closing:
      'Interested in playing cricket, participating in a match or collaborating with our sports community? Contact Red Tigers to learn more.',

    email: 'business@yaazhtech.com',
  };

  return (
    <ScreenLayout>

      <SectionTitle title={CRICKET_CONTENT.title} />

      <Card style={{ padding: 22, gap: 12 }}>

        <Text style={s.title}>
          {CRICKET_CONTENT.subtitle}
        </Text>

        <Text style={s.body}>
          {CRICKET_CONTENT.description}
        </Text>

        <Text style={s.body}>
          {CRICKET_CONTENT.purpose}
        </Text>

      </Card>

      <SectionTitle title="Cricket Activities" />

      {CRICKET_CONTENT.activities.map((activity) => (
        <Card
          key={activity.title}
          style={{ padding: 22, gap: 8 }}
        >

          <Text style={s.title}>
            {activity.title}
          </Text>

          <Text style={s.body}>
            {activity.description}
          </Text>

        </Card>
      ))}

      <SectionTitle title="Get Involved" />

      <Card style={{ padding: 22, gap: 10 }}>

        <Text style={s.body}>
          {CRICKET_CONTENT.closing}
        </Text>

        <Link
          label="Contact Cricket Team"
          onPress={() =>
            Linking.openURL(
              `mailto:${CRICKET_CONTENT.email}?subject=Cricket%20Enquiry`
            )
          }
        />

      </Card>

    </ScreenLayout>
  );
}
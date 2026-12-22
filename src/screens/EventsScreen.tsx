import React from 'react';
import { Text, Linking } from 'react-native';

import ScreenLayout from '../components/ScreenLayout';
import { Card, SectionTitle, Link, s } from '../components/ui';

export default function EventsScreen() {

  const EVENTS_CONTENT = {
    title: 'Red Tigers Events',

    subtitle: 'Connect Through Technology and Sports',

    description:
      'Red Tigers organizes professional, technical and sporting events to bring together members, IT professionals, entrepreneurs, companies and cricket enthusiasts.',

    purpose:
      'Our events are designed to encourage professional exchange, networking, knowledge sharing and community participation.',

    categories: [
      {
        title: 'Professional Networking Events',
        description:
          'Meet professionals, entrepreneurs and companies to exchange ideas and build professional relationships.',
      },
      {
        title: 'Technical Meetups',
        description:
          'Participate in technology-focused discussions, professional exchanges and knowledge-sharing sessions.',
      },
      {
        title: 'Technology Workshops',
        description:
          'Explore technical topics and collaborative learning through structured workshops.',
      },
      {
        title: 'Entrepreneur Meetings',
        description:
          'Connect with entrepreneurs, startups and professionals to discuss ideas and potential collaborations.',
      },
      {
        title: 'Cricket Training',
        description:
          'Participate in cricket training sessions that encourage teamwork and sporting development.',
      },
      {
        title: 'Friendly Cricket Matches',
        description:
          'Enjoy community cricket matches that promote sportsmanship and strengthen relationships between players.',
      },
      {
        title: 'Cricket Tournaments',
        description:
          'Participate in sporting tournaments that bring together cricket teams and communities.',
      },
      {
        title: 'Community and Collaboration Events',
        description:
          'Build connections with companies, universities, associations and institutions through collaborative activities.',
      },
    ],

    closing:
      'For event participation, professional networking and collaboration enquiries, please contact the Red Tigers association.',

    email: 'business@yaazhtech.com',
  };

  return (
    <ScreenLayout>

      <SectionTitle title={EVENTS_CONTENT.title} />

      <Card style={{ padding: 22, gap: 12 }}>

        <Text style={s.title}>
          {EVENTS_CONTENT.subtitle}
        </Text>

        <Text style={s.body}>
          {EVENTS_CONTENT.description}
        </Text>

        <Text style={s.body}>
          {EVENTS_CONTENT.purpose}
        </Text>

      </Card>

      <SectionTitle title="Event Categories" />

      {EVENTS_CONTENT.categories.map((category) => (
        <Card
          key={category.title}
          style={{ padding: 22, gap: 8 }}
        >

          <Text style={s.title}>
            {category.title}
          </Text>

          <Text style={s.body}>
            {category.description}
          </Text>

        </Card>
      ))}

      <SectionTitle title="Event Enquiries" />

      <Card style={{ padding: 22, gap: 10 }}>

        <Text style={s.body}>
          {EVENTS_CONTENT.closing}
        </Text>

        <Link
          label="Contact Event Team"
          onPress={() =>
            Linking.openURL(
              `mailto:${EVENTS_CONTENT.email}?subject=Event%20Enquiry`
            )
          }
        />

      </Card>

    </ScreenLayout>
  );
}
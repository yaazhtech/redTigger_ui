import React from 'react';
import { Text, View, Linking } from 'react-native';

import ScreenLayout from '../components/ScreenLayout';
import { Card, SectionTitle, Link, s } from '../components/ui';

export default function TechnicalScreen() {

  const TECHNICAL_CONTENT = {
    title: 'Technical Network',

    subtitle: 'Connect, Collaborate and Innovate',

    description:
      'The Technical Network of Red Tigers brings together IT professionals, entrepreneurs, startups and companies to encourage professional exchange, knowledge sharing and technology collaboration.',

    purpose:
      'Our technical community provides a platform for professionals to connect, exchange ideas and explore opportunities for future projects and product development.',

    activities: [
      {
        title: 'Professional Networking',
        description:
          'Connect with IT professionals, entrepreneurs, startups and technology companies to build meaningful professional relationships.',
      },
      {
        title: 'Technology Workshops',
        description:
          'Participate in technical workshops and knowledge-sharing sessions focused on professional development and emerging technology ideas.',
      },
      {
        title: 'Technical Meetups',
        description:
          'Meet fellow professionals, exchange experiences and discuss technology-related topics in a collaborative environment.',
      },
      {
        title: 'Project and Product Ideas',
        description:
          'Explore and discuss potential future projects, innovative solutions and product ideas with like-minded professionals.',
      },
      {
        title: 'Industry Collaboration',
        description:
          'Encourage cooperation with companies, universities, associations and institutions to strengthen the professional network.',
      },
      {
        title: 'Entrepreneur Networking',
        description:
          'Bring entrepreneurs and technology professionals together to exchange ideas and explore collaboration opportunities.',
      },
    ],

    closing:
      'Whether you are an IT professional, entrepreneur, startup founder or technology enthusiast, Red Tigers welcomes your participation in our technical community.',

    email: 'business@yaazhtech.com',
  };

  return (
    <ScreenLayout>

      <SectionTitle title={TECHNICAL_CONTENT.title} />

      <Card style={{ padding: 22, gap: 12 }}>

        <Text style={s.title}>
          {TECHNICAL_CONTENT.subtitle}
        </Text>

        <Text style={s.body}>
          {TECHNICAL_CONTENT.description}
        </Text>

        <Text style={s.body}>
          {TECHNICAL_CONTENT.purpose}
        </Text>

      </Card>

      <SectionTitle title="Technical Activities" />

      {TECHNICAL_CONTENT.activities.map((activity) => (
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

      <SectionTitle title="Join Our Technical Network" />

      <Card style={{ padding: 22, gap: 10 }}>

        <Text style={s.body}>
          {TECHNICAL_CONTENT.closing}
        </Text>

        <Link
          label="Contact Us"
          onPress={() =>
            Linking.openURL(
              `mailto:${TECHNICAL_CONTENT.email}?subject=Technical%20Network%20Enquiry`
            )
          }
        />

      </Card>

    </ScreenLayout>
  );
}
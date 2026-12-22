import React from 'react';
import { Text, View, Linking } from 'react-native';

import ScreenLayout from '../components/ScreenLayout';
import { Card, SectionTitle, Link, s } from '../components/ui';

export default function AboutScreen() {

  const ABOUT_CONTENT = {
    title: 'About Red Tigers',

    subtitle: 'Technology, Sports and Professional Networking',

    description:
      'Red Tigers Tech & Sports Network is an independent, non-profit association based in Wiesbaden, Germany. The association brings together technology professionals, entrepreneurs, companies, startups and cricket enthusiasts through professional networking and sporting activities.',

    mission:
      'Our mission is to create a collaborative platform that encourages professional exchange, technology innovation, knowledge sharing and sports participation.',

    vision:
      'To build a strong and connected community where technology and sports come together to create meaningful professional and social opportunities.',

    objectives: [
      'Promote professional networking among IT professionals and entrepreneurs.',
      'Encourage knowledge sharing and technology collaboration.',
      'Support the exchange of future project and product ideas.',
      'Organize cricket training, friendly matches and tournaments.',
      'Build relationships with companies, universities and other associations.',
      'Organize professional meetups, workshops and networking events.',
    ],

    location: 'Wiesbaden, Germany',

    independence:
      'Red Tigers operates as an independent, non-profit association and is not established for the commercial benefit of any individual member company.',

    yaazhtech: {
      title: 'About YaazhTech',

      description:
        'YaazhTech Software Solutions was founded in June 2024, with its headquarters in Germany and an offshore engineering and development center in India.',

      details:
        'The company delivers enterprise-grade software solutions for global clients across Finance, Retail and Web Applications.',

      founder: 'Selvaraj Kannaiyan',

      designation: 'Founder & CTO',

      website: 'https://yaazhtech.com',

      email: 'business@yaazhtech.com',
    },
  };

  return (
    <ScreenLayout>

      <SectionTitle title={ABOUT_CONTENT.title} />

      <Card style={{ padding: 22, gap: 12 }}>

        <Text style={s.title}>
          {ABOUT_CONTENT.subtitle}
        </Text>

        <Text style={s.body}>
          {ABOUT_CONTENT.description}
        </Text>

        <Text style={s.body}>
          {ABOUT_CONTENT.location}
        </Text>

      </Card>

      <SectionTitle title="Our Mission" />

      <Card style={{ padding: 22, gap: 8 }}>
        <Text style={s.body}>
          {ABOUT_CONTENT.mission}
        </Text>
      </Card>

      <SectionTitle title="Our Vision" />

      <Card style={{ padding: 22, gap: 8 }}>
        <Text style={s.body}>
          {ABOUT_CONTENT.vision}
        </Text>
      </Card>

      <SectionTitle title="Our Objectives" />

      <Card style={{ padding: 22, gap: 12 }}>

        {ABOUT_CONTENT.objectives.map((objective, index) => (
          <View
            key={index}
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
              gap: 8,
            }}
          >
            <Text style={s.body}>•</Text>

            <Text style={[s.body, { flex: 1 }]}>
              {objective}
            </Text>
          </View>
        ))}

      </Card>

      <SectionTitle title="Independent Association" />

      <Card style={{ padding: 22, gap: 8 }}>
        <Text style={s.body}>
          {ABOUT_CONTENT.independence}
        </Text>
      </Card>

      <SectionTitle title={ABOUT_CONTENT.yaazhtech.title} />

      <Card style={{ padding: 22, gap: 12 }}>

        <Text style={s.body}>
          {ABOUT_CONTENT.yaazhtech.description}
        </Text>

        <Text style={s.body}>
          {ABOUT_CONTENT.yaazhtech.details}
        </Text>

        <Text style={s.title}>
          {ABOUT_CONTENT.yaazhtech.founder}
        </Text>

        <Text style={s.body}>
          {ABOUT_CONTENT.yaazhtech.designation}
        </Text>

        <Link
          label="Visit YaazhTech Website"
          onPress={() =>
            Linking.openURL(ABOUT_CONTENT.yaazhtech.website)
          }
        />

        <Link
          label={ABOUT_CONTENT.yaazhtech.email}
          onPress={() =>
            Linking.openURL(
              `mailto:${ABOUT_CONTENT.yaazhtech.email}`
            )
          }
        />

      </Card>

    </ScreenLayout>
  );
}
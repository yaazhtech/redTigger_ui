import React from 'react';
import { Text, Image } from 'react-native';

import ScreenLayout from '../components/ScreenLayout';

import {
  Card,
  SectionTitle,
  Bullets,
  s,
} from '../components/ui';

const BENEFITS = [
  'Build professional relationships with IT experts and entrepreneurs.',
  'Share technical knowledge, ideas and project opportunities.',
  'Participate in workshops, meetups and networking events.',
  'Enjoy cricket training, friendly matches and tournaments.',
  'Connect with companies, universities and other associations.',
  'Develop teamwork, communication and leadership skills.',
];

export default function AboutScreen() {
  return (
    <ScreenLayout>

      <SectionTitle title="About Red Tigers" />

      <Card style={{ padding: 22, gap: 14 }}>

        <Image
          source={require('../../assets/images/crowd.png')}
          resizeMode="cover"
          style={{
            width: '100%',
            height: 240,
            borderRadius: 14,
          }}
        />

        <Text style={s.title}>
          Red Tigers Tech & Sports Network
        </Text>

        <Text style={s.body}>
          Red Tigers is a community based in
          Wiesbaden, Germany, bringing together
          technology professionals, entrepreneurs,
          companies, students and cricket enthusiasts.
        </Text>

        <Text style={s.body}>
          We believe that professional networking,
          knowledge sharing and sporting activities
          can create meaningful connections and
          strengthen our community.
        </Text>

      </Card>

      <SectionTitle title="Our Mission" />

      <Card style={{ padding: 22 }}>
        <Text style={s.body}>
          To create a platform for professional
          exchange, technology collaboration,
          project and product ideas, and cricket
          activities.
        </Text>
      </Card>

      <SectionTitle title="Our Vision" />

      <Card style={{ padding: 22 }}>
        <Text style={s.body}>
          To build an inclusive and connected
          community where technology and sports
          bring people together.
        </Text>
      </Card>

      <SectionTitle title="Why Join Red Tigers?" />

      <Card style={{ padding: 22 }}>
        <Bullets items={BENEFITS} />
      </Card>

      <SectionTitle title="Who Can Join?" />

      <Card style={{ padding: 22, gap: 10 }}>
        <Text style={s.body}>
          We welcome IT professionals, software
          developers, entrepreneurs, students,
          cricket players and community supporters.
        </Text>

        <Text style={s.body}>
          You do not need to play cricket to join
          the technology network, and you do not
          need technical experience to join the
          cricket community.
        </Text>

        <Text style={s.body}>
          Membership is open regardless of origin,
          nationality or religion, subject to
          admission by the board.
        </Text>
      </Card>

      <SectionTitle title="Our Association" />

      <Card style={{ padding: 22, gap: 8 }}>
        <Text style={s.body}>
          Location: Wiesbaden, Germany
        </Text>

        <Text style={s.body}>
          1st Chairperson: Selvaraj Kannaiyan
        </Text>

        <Text style={s.body}>
          2nd Chairperson & Treasurer:
          Sangamithra Pon
        </Text>
      </Card>

    </ScreenLayout>
  );
}
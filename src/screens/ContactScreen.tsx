import React from 'react';
import { Text, View, Linking } from 'react-native';

import ScreenLayout from '../components/ScreenLayout';
import { Card, SectionTitle, Link, s } from '../components/ui';

export default function ContactScreen() {

  const CONTACT_CONTENT = {
    title: 'Contact Us',

    subtitle: 'Get in Touch with Red Tigers',

    description:
      'Whether you are interested in joining our association, participating in an event, exploring technology collaborations or becoming part of our cricket community, we would love to hear from you.',

    location: 'Wiesbaden, Germany',

    email: 'business@yaazhtech.com',

    contacts: [
      {
        name: 'Selvaraj Kannaiyan',
        designation: '1st Chairperson',
        email: 'business@yaazhtech.com',
      },
      {
        name: 'Sangamithra Pon',
        designation: '2nd Chairperson & Treasurer',
        email: 'business@yaazhtech.com',
      },
    ],

    closing:
      'Connect with us to explore membership, professional networking, cricket activities and community collaborations.',
  };

  const YAAZHTECH_INFO = {
    title: 'About YaazhTech',

    description:
      'YaazhTech Software Solutions is a technology company founded in June 2024, with its headquarters in Germany and an offshore engineering and development center in India.',

    details:
      'YaazhTech delivers enterprise-grade software solutions for global clients across Finance, Retail and Web Applications.',

    founder: 'Selvaraj Kannaiyan',

    designation: 'Founder & CTO',

    website: 'https://yaazhtech.com',

    email: 'business@yaazhtech.com',
  };

  const openEmail = (email: string) => {
    Linking.openURL(`mailto:${email}`);
  };

  const openWebsite = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <ScreenLayout>

      {/* CONTACT PAGE */}
      <SectionTitle title={CONTACT_CONTENT.title} />

      <Card style={{ padding: 22, gap: 12 }}>

        <Text style={s.title}>
          {CONTACT_CONTENT.subtitle}
        </Text>

        <Text style={s.body}>
          {CONTACT_CONTENT.description}
        </Text>

        <View style={{ gap: 6, marginTop: 12 }}>

          <Text style={s.title}>
            Location
          </Text>

          <Text style={s.body}>
            {CONTACT_CONTENT.location}
          </Text>

        </View>

        <View style={{ gap: 6, marginTop: 12 }}>

          <Text style={s.title}>
            Email
          </Text>

          <Link
            label={CONTACT_CONTENT.email}
            onPress={() => openEmail(CONTACT_CONTENT.email)}
          />

        </View>

      </Card>

      {/* ASSOCIATION LEADERSHIP */}
      <SectionTitle title="Board Members" />

      {CONTACT_CONTENT.contacts.map((contact) => (
        <Card
          key={contact.name}
          style={{ padding: 22, gap: 8 }}
        >

          <Text style={s.title}>
            {contact.name}
          </Text>

          <Text style={s.body}>
            {contact.designation}
          </Text>

          <Link
            label={contact.email}
            onPress={() => openEmail(contact.email)}
          />

        </Card>
      ))}

      {/* YAAZHTECH INFORMATION */}
      <SectionTitle title={YAAZHTECH_INFO.title} />

      <Card style={{ padding: 22, gap: 10 }}>

        <Text style={s.body}>
          {YAAZHTECH_INFO.description}
        </Text>

        <Text style={s.body}>
          {YAAZHTECH_INFO.details}
        </Text>

        <Text style={s.title}>
          {YAAZHTECH_INFO.founder}
        </Text>

        <Text style={s.body}>
          {YAAZHTECH_INFO.designation}
        </Text>

        <Link
          label="Visit YaazhTech Website"
          onPress={() => openWebsite(YAAZHTECH_INFO.website)}
        />

        <Link
          label={YAAZHTECH_INFO.email}
          onPress={() => openEmail(YAAZHTECH_INFO.email)}
        />

      </Card>

      {/* CLOSING MESSAGE */}
      <Card style={{ padding: 22, gap: 8 }}>

        <Text style={s.body}>
          {CONTACT_CONTENT.closing}
        </Text>

      </Card>

    </ScreenLayout>
  );
}
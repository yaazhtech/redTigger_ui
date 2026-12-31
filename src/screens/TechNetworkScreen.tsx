import React from 'react';

import {
  View,
  Text,
  Image,
} from 'react-native';

import ScreenLayout from '../components/ScreenLayout';

import {
  Card,
  SectionTitle,
  Button,
  s,
} from '../components/ui';

import useGo from '../hooks/useGo';

const ACTIVITIES = [

  {
    title: 'Professional Networking',
    description:
      'Meet IT professionals, entrepreneurs, ' +
      'startup founders and companies. Build ' +
      'meaningful professional relationships ' +
      'within the technology community.',
  },

  {
    title: 'Technology Workshops',
    description:
      'Explore technology topics through ' +
      'knowledge-sharing sessions, practical ' +
      'workshops and collaborative learning.',
  },

  {
    title: 'Project & Product Ideas',
    description:
      'Share innovative ideas, discuss real-world ' +
      'challenges and explore opportunities to ' +
      'develop projects and products together.',
  },

  {
    title: 'Entrepreneur Networking',
    description:
      'Connect with entrepreneurs and startup ' +
      'founders to exchange experiences, business ' +
      'ideas and potential collaboration opportunities.',
  },

  {
    title: 'Technical Meetups',
    description:
      'Participate in community discussions, ' +
      'professional meetups and sessions with ' +
      'people who share your technology interests.',
  },

  {
    title: 'Industry Collaboration',
    description:
      'Encourage cooperation with companies, ' +
      'universities, associations and institutions ' +
      'to strengthen the professional network.',
  },

];

const BENEFITS = [

  'Build a strong professional network.',

  'Exchange technical knowledge and experience.',

  'Explore collaborative project opportunities.',

  'Connect with entrepreneurs and startups.',

  'Develop communication and leadership skills.',

  'Participate in workshops and meetups.',

  'Learn from professionals across different IT domains.',

];

export default function TechNetworkScreen() {

  const go = useGo();

  return (

    <ScreenLayout>

      <SectionTitle title="Technology Network" />

      <Card style={{ padding: 20, gap: 16 }}>

        <Image
          source={require('../../assets/images/ev1.png')}
          resizeMode="cover"
          style={{
            width: '100%',
            height: 260,
            borderRadius: 14,
          }}
        />

        <Text style={s.title}>
          Connect. Collaborate. Innovate.
        </Text>

        <Text style={s.body}>
          The Red Tigers Technology Network
          brings together IT professionals,
          entrepreneurs, startups, companies
          and technology enthusiasts in Wiesbaden.
        </Text>

        <Text style={s.body}>
          Our community provides a platform
          for professional exchange, knowledge
          sharing and the development of future
          project and product ideas.
        </Text>

      </Card>

      <SectionTitle title="Why Join the Technology Network?" />

      <Card style={{ padding: 22, gap: 12 }}>

        {BENEFITS.map(benefit => (

          <Text
            key={benefit}
            style={s.body}
          >
            • {benefit}
          </Text>

        ))}

      </Card>

      <SectionTitle title="What We Do" />

      {ACTIVITIES.map(activity => (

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

      <SectionTitle title="Who Can Join?" />

      <Card style={{ padding: 22, gap: 12 }}>

        <Text style={s.body}>
          • Software developers
        </Text>

        <Text style={s.body}>
          • IT professionals and engineers
        </Text>

        <Text style={s.body}>
          • Entrepreneurs and startup founders
        </Text>

        <Text style={s.body}>
          • Students and technology enthusiasts
        </Text>

        <Text style={s.body}>
          • Business and industry professionals
        </Text>

        <Text style={s.body}>
          You do not need to play cricket
          to participate in the Technology Network.
          We welcome people who want to learn,
          share ideas and build connections.
        </Text>

      </Card>

      <SectionTitle title="Join Our Community" />

      <Card style={{ padding: 22, gap: 12 }}>

        <Text style={s.body}>
          Become part of a community that
          connects technology, entrepreneurship
          and sports.
        </Text>

        <Button
          label="Become a Member"
          onPress={() => go('Membership')}
        />

        <Button
          label="Explore Events"
          variant="ghost"
          onPress={() => go('Events')}
        />

      </Card>

    </ScreenLayout>
  );
}
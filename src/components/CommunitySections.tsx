import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

const sections = [
  {
    id: 'technology',
    icon: '💻',
    title: 'Technology Network',
    description:
      'Connect with IT professionals, entrepreneurs and startups.',
    details:
      'Our Technology Network brings developers, engineers, students and entrepreneurs together to exchange knowledge, explore emerging technologies and collaborate on innovative projects.',
    benefits: [
      'Technical knowledge sharing',
      'Career and professional networking',
      'Mentoring and skill development',
      'Collaborative technology projects',
      'Startup and entrepreneurship opportunities',
    ],
  },
  {
    id: 'cricket',
    icon: '🏏',
    title: 'Cricket & Sports',
    description:
      'Build friendships and teamwork through cricket.',
    details:
      'Our Cricket & Sports community welcomes players of all experience levels. We encourage teamwork, fitness, friendship and sportsmanship through regular sporting activities.',
    benefits: [
      'Friendly cricket matches',
      'Practice and training sessions',
      'Community tournaments',
      'Team building and fitness',
      'Beginner-friendly participation',
    ],
  },
  {
    id: 'events',
    icon: '📅',
    title: 'Events & Networking',
    description:
      'Discover meetups, workshops and community events.',
    details:
      'Our events bring technology professionals, sports enthusiasts and local community members together in Wiesbaden to connect, learn and grow.',
    benefits: [
      'Professional networking meetups',
      'Technology talks and workshops',
      'Entrepreneurship meetings',
      'Community celebrations',
      'Opportunities to meet new people',
    ],
  },
];

export default function CommunitySections() {
  const { width } = useWindowDimensions();
  const desktop = width >= 900;

  const [selected, setSelected] = useState<string | null>(
    null
  );

  const active = sections.find(s => s.id === selected);

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.row,
          desktop && styles.desktopRow,
        ]}
      >
        {sections.map(section => (
          <Pressable
            key={section.id}
            onPress={() =>
              setSelected(current =>
                current === section.id ? null : section.id
              )
            }
            style={[
              styles.card,
              desktop && styles.desktopCard,
              selected === section.id && styles.selected,
            ]}
          >
            <Text style={styles.icon}>
              {section.icon}
            </Text>

            <View style={styles.cardContent}>
              <Text style={styles.title}>
                {section.title}
              </Text>

              <Text style={styles.body}>
                {section.description}
              </Text>

              <Text style={styles.link}>
                {selected === section.id
                  ? 'Show Less ↑'
                  : 'Learn More →'}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>

      {active && (
        <View style={styles.details}>
          <Text style={styles.detailTitle}>
            {active.title}
          </Text>

          <Text style={styles.body}>
            {active.details}
          </Text>

          <Text style={styles.title}>
            Why Join?
          </Text>

          {active.benefits.map(benefit => (
            <Text key={benefit} style={styles.benefit}>
              ✓  {benefit}
            </Text>
          ))}

          <Pressable onPress={() => setSelected(null)}>
            <Text style={styles.link}>Close ↑</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    marginVertical: 16,
  },
  row: {
    gap: 16,
  },
  desktopRow: {
    flexDirection: 'row',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: '#f0dada',
  },
  desktopCard: {
    flex: 1,
  },
  selected: {
    borderColor: '#a10c0c',
    backgroundColor: '#fff8f8',
  },
  icon: {
    fontSize: 30,
  },
  cardContent: {
    flex: 1,
    gap: 7,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#580b0b',
  },
  body: {
    fontSize: 15,
    lineHeight: 24,
    color: '#594444',
  },
  link: {
    fontSize: 15,
    fontWeight: '700',
    color: '#a10c0c',
  },
  details: {
    padding: 24,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    gap: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#800000',
  },
  detailTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#760b0b',
  },
  benefit: {
    fontSize: 16,
    color: '#493737',
    lineHeight: 25,
  },
});
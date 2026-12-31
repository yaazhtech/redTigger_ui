import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from 'react-native';

type Activity = {
  id: string;
  title: string;
  description: string;
  image: string;
  tag: string;
};

const activities: Activity[] = [
  {
    id: 'technology',
    title: 'Technology & Networking',
    description:
      'Connect with developers, IT professionals and entrepreneurs. Share knowledge, explore new technologies and collaborate on innovative projects.',
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=85',
    tag: 'Technology',
  },
  {
    id: 'cricket',
    title: 'Cricket & Sports',
    description:
      'Enjoy cricket practice, friendly matches and tournaments. Build teamwork, confidence and friendships through sports.',
    image:
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1200&q=85',
    tag: 'Sports',
  },
  {
    id: 'events',
    title: 'Community Events',
    description:
      'Participate in professional meetups, workshops, cultural celebrations and community activities with Red Tigers.',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=85',
    tag: 'Community',
  },
];

export default function EventActivities() {
  const { width } = useWindowDimensions();

  const columns = width >= 1000 ? 3 : width >= 650 ? 2 : 1;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Our Event Activities
      </Text>

      <View style={styles.underline} />

      <Text style={styles.subtitle}>
        Explore our technology, sports and community
        activities.
      </Text>

      <View style={styles.grid}>
        {activities.map((activity) => (
          <View
            key={activity.id}
            style={[
              styles.card,
              {
                width:
                  columns === 3
                    ? '32%'
                    : columns === 2
                    ? '48%'
                    : '100%',
              },
            ]}
          >
            <Image
              source={{ uri: activity.image }}
              style={styles.image}
              resizeMode="cover"
            />

            <View style={styles.content}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {activity.tag}
                </Text>
              </View>

              <Text style={styles.title}>
                {activity.title}
              </Text>

              <Text style={styles.description}>
                {activity.description}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },

  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: '#790909',
  },

  underline: {
    width: 55,
    height: 4,
    backgroundColor: '#A30D16',
    borderRadius: 4,
    marginTop: 8,
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 25,
    color: '#654949',
    marginBottom: 24,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0DDDD',

    shadowColor: '#600000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 3,
  },

  image: {
    width: '100%',
    height: 210,
    backgroundColor: '#F5E5E5',
  },

  content: {
    padding: 20,
    flex: 1,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FCE8E8',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 12,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#920C13',
  },

  title: {
    fontSize: 21,
    fontWeight: '700',
    color: '#65080D',
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    lineHeight: 23,
    color: '#584545',
  },
});
import React from 'react';

import {
  View,
  type ViewStyle,
} from 'react-native';

import useGo from '../hooks/useGo';
import useLayout from '../hooks/useLayout';

import ScreenLayout from '../components/ScreenLayout';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import JoinBanner from '../components/JoinBanner';
import CommunitySections from '../components/CommunitySections';
import UpcomingEvents from '../components/UpcomingEvents';

import { FEATURES } from '../data/content';
import { maxWidth } from '../constants/theme';

export default function HomeScreen() {

  const go = useGo();

  const { wide, phone } = useLayout();

  const pad: ViewStyle = {
    maxWidth,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: phone ? 16 : 24,
  };

  const row: ViewStyle = {
    flexDirection: wide ? 'row' : 'column',
    gap: phone ? 10 : 16,
  };

  return (

    <ScreenLayout bare>

      {/* HERO */}

      <Hero
        onExplore={() => go('Events')}
        onJoin={() => go('Membership')}
      />

      {/* TECHNOLOGY, CRICKET AND EVENTS */}
       <CommunitySections />
      {/* <View style={[pad, { paddingTop: 22 }]}>

        <View style={row}>

          {FEATURES.map(feature => (

            <FeatureCard
              key={feature.title}
              item={feature}
              wide={wide}
              onPress={() => go(feature.route)}
            />

          ))}

        </View>

      </View> */}

      {/* UPCOMING EVENTS */}

      <View style={[pad, { paddingTop: 30 }]}>

        <UpcomingEvents
          wide={wide}
          limit={3}
          onViewAll={() => go('Events')}
        />

      </View>

      {/* MEMBERSHIP BANNER */}

      <View style={[pad, { paddingTop: 26 }]}>

        <JoinBanner
          onPress={() => go('Membership')}
        />

      </View>

    </ScreenLayout>
  );
}
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

import { Button } from './ui';

const hero = require('../../assets/images/hero.png');

export default function Hero({
  onExplore,
  onJoin,
}: {
  onExplore: () => void;
  onJoin: () => void;
}) {
  const { width } = useWindowDimensions();

  const wide = width >= 900;

  return (
    <View style={s.background}>
      <View
        style={[
          s.container,
          wide && s.desktop,
        ]}
      >
        <View
          style={[
            s.content,
            wide && s.desktopContent,
          ]}
        >
         
          <Text style={s.heading}>
            Code. Play.{'\n'}Roar Together.
          </Text>

          <Text style={s.description}>
            A community connecting technology
            professionals, entrepreneurs, students
            and cricket enthusiasts in Wiesbaden.
          </Text>

          <View style={s.actions}>
            <Button
              label="Explore Events"
              onPress={onExplore}
            />

            <Button
              label="Join Our Community"
              variant="ghost"
              arrow={false}
              onPress={onJoin}
            />
          </View>
        </View>

        <View
          style={[
            s.imageContainer,
            wide && s.desktopImageContainer,
          ]}
        >
          <Image
            source={hero}
            resizeMode="cover"
            style={s.image}
          />
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  background: {
    width: '100%',
    backgroundColor: '#FFF3F2',
  },

  container: {
    width: '100%',
    maxWidth: 1400,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
    gap: 24,
  },

  desktop: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 48,
    gap: 32,
  },

  content: {
    width: '100%',
    minWidth: 0,
    gap: 16,
  },

  desktopContent: {
    width: '43%',
    flexShrink: 0,
  },

  eyebrow: {
    color: '#B91C1C',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.2,
    lineHeight: 20,
  },

  heading: {
    color: '#861B1B',
    fontSize: 44,
    lineHeight: 52,
    fontWeight: '800',
  },

  description: {
    color: '#374151',
    fontSize: 18,
    lineHeight: 28,
  },

  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },

  imageContainer: {
    width: '100%',
    height: 250,
    borderRadius: 18,
    overflow: 'hidden',
  },

  desktopImageContainer: {
    flex: 1,
    height: 400,
    minWidth: 0,
  },

  image: {
    width: '100%',
    height: '100%',
  },
});
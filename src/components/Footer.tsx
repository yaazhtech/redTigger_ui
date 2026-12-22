import React from 'react';
import {
  View,
  Text,
  Pressable,
  Linking,
  StyleSheet,
} from 'react-native';

import useGo from '../hooks/useGo';
import { FontAwesome5, MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import Brand from './Brand';
import useLayout from '../hooks/useLayout';
import { ASSOCIATION as A } from '../constants/config';
import { colors, maxWidth } from '../constants/theme';

type IconName = React.ComponentProps<typeof Icon>['name'];
 type SocialIconName = keyof typeof FontAwesome5.glyphMap;


const SOCIAL: [IconName, string][] = [
  ['linkedin', 'linkedin'],
  ['youtube', 'youtube'],
  ['twitter', 'x'],
  ['instagram', 'instagram'],
];

export default function Footer() {
  const { phone } = useLayout();
  const go = useGo();

 
const SOCIAL_LINKS: {
  name: string;
  icon: SocialIconName;
  url: string;
  color: string;
}[] = [
  {
    name: 'google',
    icon: 'google',
    url: 'https://www.google.com/search?q=Yaazhtech+Software+Solutions+Pvt+Ltd+Reviews',
    color: '#ffffff',
  },
  {
    name: 'linkedin',
    icon: 'linkedin-in',
    url: 'https://www.linkedin.com/company/yaazhtech-germany/posts/?feedView=all',
    color: '#ffffff',
  },
  
  {
    name: 'facebook',
    icon: 'facebook-f',
    url: 'https://www.facebook.com/profile.php?id=61577051264886',
    color: '#ffffff',
  },
  {
    name: 'youtube',
    icon: 'youtube',
    url: 'https://www.youtube.com/@YaazhtechSoftwareMedia',
    color: '#ffffff',
  },
  {
    name: 'instagram',
    icon: 'instagram',
    url: 'https://www.instagram.com/yaazhtechsoftware/',
    color: '#ffffff',
  },
];

  return (
    <View style={{ backgroundColor: colors.navy, marginTop: 34 }}>
      <View
        style={[
          s.row,
          phone && {
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 14,
            paddingVertical: 20,
          },
        ]}
      >
        <Brand small />

        <Text
          style={[
            s.tag,
            phone && {
              borderLeftWidth: 0,
              paddingLeft: 0,
            },
          ]}
        >
          {A.tagline}
        </Text>

      <View style={s.socialContainer}>
  {SOCIAL_LINKS.map((social) => (
    <Pressable
      key={social.name}
      accessibilityRole="link"
      accessibilityLabel={social.name}
      style={s.soc}
      onPress={() => {
        void Linking.openURL(social.url).catch((error) => {
          console.warn('Unable to open social link:', error);
        });
      }}
    >
      <FontAwesome5
        name={social.icon}
        size={18}
        color={social.color}
      />
    </Pressable>
  ))}
</View>

        <View style={s.loc}>
          <Icon name="map-marker" size={18} color="#fff" />
          <Text style={s.locText}>{A.seat}</Text>
        </View>
      </View>

      <Pressable
        onPress={() => go('Legal')}
        style={s.legalBar}
      >
        <Text style={s.legal}>
          {A.name} ({A.status}) · Non-profit association ·
          Statutes & legal info
        </Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    minHeight: 84,
    justifyContent: 'space-between',
    maxWidth,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 20,
  },

  tag: {
    color: '#fff',
    fontSize: 14,
    borderLeftWidth: 1,
    borderLeftColor: '#ffffff44',
    paddingLeft: 24,
  },

  soc: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#ffffff22',
    alignItems: 'center',
    justifyContent: 'center',
  },

  loc: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  locText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },

  legalBar: {
    backgroundColor: '#730b0b',
    padding: 10,
  },

  legal: {
    color: '#f3f4f5',
    fontSize: 12,
    textAlign: 'center',
  },
  socialContainer: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 10,
},
});
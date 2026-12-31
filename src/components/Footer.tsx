import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  Linking,
  StyleSheet,
} from 'react-native';

import {
  FontAwesome5,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import useGo from '../hooks/useGo';
import useLayout from '../hooks/useLayout';

import { ASSOCIATION as A } from '../constants/config';
import { maxWidth } from '../constants/theme';

type SocialIcon =
  keyof typeof FontAwesome5.glyphMap;

const SOCIAL_LINKS: {
  name: string;
  icon: SocialIcon;
  url: string;
}[] = [
  {
    name: 'Google',
    icon: 'google',
    url: 'https://www.google.com/search?q=Yaazhtech+Software+Solutions+Pvt+Ltd+Reviews',
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin-in',
    url: 'https://www.linkedin.com/company/yaazhtech-germany/posts/?feedView=all',
  },
  {
    name: 'Facebook',
    icon: 'facebook-f',
    url: 'https://www.facebook.com/profile.php?id=61577051264886',
  },
  {
    name: 'YouTube',
    icon: 'youtube',
    url: 'https://www.youtube.com/@YaazhtechSoftwareMedia',
  },
  {
    name: 'Instagram',
    icon: 'instagram',
    url: 'https://www.instagram.com/yaazhtechsoftware/',
  },
];

export default function Footer() {
  const { phone } = useLayout();
  const go = useGo();

  return (
    <View style={styles.footer}>

      <View
        style={[
          styles.container,
          phone && styles.mobileContainer,
        ]}
      >

        {/* RED TIGERS BRAND */}
        <View
          style={[
            styles.brandColumn,
            phone && styles.mobileBrand,
          ]}
        >
          <View style={styles.brandRow}>
            <Image
              source={require('../../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />

            <View style={styles.brandText}>
              <Text style={styles.brandName}>
                Red Tigers
              </Text>

              <Text style={styles.brandSubtitle}>
                Tech & Sports Network
              </Text>
            </View>
          </View>

          <Text style={styles.tagline}>
            Connect. Collaborate. Grow.
          </Text>

          {!phone && (
            <View style={styles.location}>
              <MaterialCommunityIcons
                name="map-marker"
                size={16}
                color="#FFFFFF"
              />

              <Text style={styles.locationText}>
                {A.seat}
              </Text>
            </View>
          )}
        </View>

        {/* QUICK LINKS + SOCIAL MEDIA */}
        <View
          style={[
            styles.linksContainer,
            phone && styles.mobileLinks,
          ]}
        >

          {/* QUICK LINKS */}
          <View style={styles.linkColumn}>
            <Text style={styles.heading}>
              Quick Links
            </Text>

            <Pressable
              accessibilityRole="link"
              onPress={() => go('Privacy')}
            >
              <Text style={styles.link}>
                Privacy Policy
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="link"
              onPress={() => go('Contact')}
            >
              <Text style={styles.link}>
                Support
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="link"
              onPress={() => go('Legal')}
            >
              <Text style={styles.link}>
                Legal & Statutes
              </Text>
            </Pressable>
          </View>

          {/* SOCIAL MEDIA */}
          <View style={styles.socialColumn}>
            <Text style={styles.heading}>
              Social Media
            </Text>

            <View style={styles.socialRow}>
              {SOCIAL_LINKS.map((social) => (
                <Pressable
                  key={social.name}
                  accessibilityRole="link"
                  accessibilityLabel={social.name}
                  style={styles.socialButton}
                  onPress={() => {
                    void Linking.openURL(social.url)
                      .catch(console.warn);
                  }}
                >
                  <FontAwesome5
                    name={social.icon}
                    size={phone ? 13 : 17}
                    color="#FFFFFF"
                  />
                </Pressable>
              ))}
            </View>
          </View>

        </View>

        {/* MOBILE LOCATION */}
        {phone && (
          <View style={styles.mobileLocation}>
            <MaterialCommunityIcons
              name="map-marker"
              size={14}
              color="#FFFFFF"
            />

            <Text style={styles.locationText}>
              {A.seat}
            </Text>
          </View>
        )}

      </View>

      {/* COPYRIGHT */}
      <View style={styles.bottomBar}>
        <Text style={styles.copyright}>
          © {new Date().getFullYear()} Red Tigers
          {' '}Tech & Sports Network
        </Text>

        <Text style={styles.bottomText}>
          Non-profit association · e.V. in formation
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  footer: {
    backgroundColor: '#790C0C',
    marginTop: 8,
    width: '100%',
    flexShrink: 0,
  },

  container: {
    width: '100%',
    maxWidth,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 24,
  },

  mobileContainer: {
    flexDirection: 'column',
    alignItems: 'stretch',
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
  },

  brandColumn: {
    flex: 1,
    gap: 5,
  },

  mobileBrand: {
    flex: 0,
    alignItems: 'center',
    gap: 4,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  logo: {
    width: 46,
    height: 46,
  },

  brandText: {
    gap: 1,
    flexShrink: 1,
  },

  brandName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },

  brandSubtitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },

  tagline: {
    color: '#FFFFFF',
    fontSize: 12,
    fontStyle: 'italic',
  },

  linksContainer: {
    flex: 2,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    gap: 24,
  },

  mobileLinks: {
    flex: 0,
    width: '100%',
    gap: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#FFFFFF33',
  },

  linkColumn: {
    flex: 1,
    gap: 2,
  },

  socialColumn: {
    flex: 1,
    gap: 5,
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },

  link: {
    color: '#FFFFFF',
    fontSize: 12,
    paddingVertical: 3,
  },

  socialRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 5,
  },

  socialButton: {
    width: 30,
    height: 30,
    borderRadius: 7,
    backgroundColor: '#FFFFFF22',
    alignItems: 'center',
    justifyContent: 'center',
  },

  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  mobileLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },

  locationText: {
    color: '#FFFFFF',
    fontSize: 12,
  },

  bottomBar: {
    backgroundColor: '#650909',
    borderTopWidth: 1,
    borderTopColor: '#FFFFFF33',
    paddingHorizontal: 10,
    paddingVertical: 7,
    alignItems: 'center',
    gap: 2,
  },

  copyright: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },

  bottomText: {
    color: '#FFFFFF',
    fontSize: 10,
    textAlign: 'center',
  },

});
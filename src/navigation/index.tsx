import React from 'react';
import { Platform } from 'react-native';

import {
  NavigationContainer,
  type LinkingOptions,
} from '@react-navigation/native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

import type {
  TabParamList,
  RootStackParamList,
} from '../types';

import { colors } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import EventsScreen from '../screens/EventsScreen';
import CricketScreen from '../screens/CricketScreen';
import MembershipScreen from '../screens/MembershipScreen';
import MoreScreen from '../screens/MoreScreen';
import AboutScreen from '../screens/AboutScreen';
import TechNetworkScreen from '../screens/TechNetworkScreen';
import ContactScreen from '../screens/ContactScreen';
import LegalScreen from '../screens/LegalScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import AccountScreen from '../screens/AccountScreen';
import MemberAreaScreen from '../screens/MemberAreaScreen';
import AdminScreen from '../screens/AdminScreen';

import {
  DeleteAccountScreen,
  PrivacyScreen,
  SupportScreen,
} from '../screens/PolicyScreens';

const Tab = createBottomTabNavigator<TabParamList>();

const Stack = createNativeStackNavigator<RootStackParamList>();

type IconName = React.ComponentProps<typeof Icon>['name'];

const TABS: [
  keyof TabParamList,
  React.ComponentType,
  IconName
][] = [
  ['Home', HomeScreen, 'home'],
  ['Events', EventsScreen, 'calendar-month-outline'],
  ['Cricket', CricketScreen, 'cricket'],
  ['Membership', MembershipScreen, 'account-group-outline'],
  ['More', MoreScreen, 'dots-horizontal'],
];

function Tabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.blue,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          display: 'none',
        },
      }}
    >
      {TABS.map(([name, comp, icon]) => (
        <Tab.Screen
          key={name}
          name={name}
          component={comp}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Icon
                name={icon}
                size={size}
                color={color}
              />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [
    'redtigersapp://',
    'http://localhost:8081',
  ],

  config: {
    initialRouteName: 'Tabs',

    screens: {
      Tabs: {
        initialRouteName: 'Home',

        screens: {
          Home: '',
          Events: 'events',
          Cricket: 'cricket',
          Membership: 'membership',
          More: 'more',
        },
      },

      About: 'about',
      TechNetwork: 'tech-network',
      Contact: 'contact',
      Legal: 'legal',
      Login: 'login',
      Register: 'register',
      Account: 'account',
      MemberArea: 'member-area',
      Admin: 'admin',
      Privacy: 'privacy',
      DeleteAccount: 'deleteaccount',
      Support: 'support',
    },
  },
};

export default function RootNavigator() {
  return (
    <NavigationContainer
      linking={Platform.OS === 'web' ? linking : undefined}
    >
      <Stack.Navigator
        initialRouteName="Tabs"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Tabs"
          component={Tabs}
        />

        <Stack.Screen
          name="About"
          component={AboutScreen}
        />

        <Stack.Screen
          name="TechNetwork"
          component={TechNetworkScreen}
        />

        <Stack.Screen
          name="Contact"
          component={ContactScreen}
        />

        <Stack.Screen
          name="Legal"
          component={LegalScreen}
        />

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Register"
          component={RegisterScreen}
        />

        <Stack.Screen
          name="Account"
          component={AccountScreen}
        />

        <Stack.Screen
          name="MemberArea"
          component={MemberAreaScreen}
        />

        <Stack.Screen
          name="Admin"
          component={AdminScreen}
        />

        <Stack.Screen
          name="Privacy"
          component={PrivacyScreen}
        />

        <Stack.Screen
          name="DeleteAccount"
          component={DeleteAccountScreen}
        />

        <Stack.Screen
          name="Support"
          component={SupportScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
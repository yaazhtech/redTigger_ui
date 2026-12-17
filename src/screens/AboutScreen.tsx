import useGo from '../hooks/useGo';
import React from 'react';
import { Text } from 'react-native';
import InfoScreen from './InfoScreen';
import { TECH_ACTIVITIES, CRICKET_ACTIVITIES } from '../data/content';
import { ASSOCIATION as A } from '../constants/config';
import { s } from '../components/ui';

export default function AboutScreen() {
  const go = useGo();
  return (
    <InfoScreen
      title="About us"
      intro={`${A.name} promotes professional exchange and networking among companies, start-ups, employees and IT professionals, and fosters sport, in particular cricket. We are a non-profit association based in ${A.seat}, founded on 25 October 2026.`}
      activities={[...TECH_ACTIVITIES, ...CRICKET_ACTIVITIES]}
      cta="Statutes and board" onCta={() => go('Legal')}
      extra={<Text style={[s.body, { marginTop: 10 }]}>Our events are independent of individual member companies. Fees and sponsoring only cover event costs and our purposes.</Text>}
    />
  );
}

import useGo from '../hooks/useGo';
import React from 'react';
import InfoScreen from './InfoScreen';
import { CRICKET_ACTIVITIES } from '../data/content';

export default function CricketScreen() {
  const go = useGo();
  return <InfoScreen title="Cricket Community"
    intro="Our cricket department brings players together for training, friendly matches and tournaments."
    activities={CRICKET_ACTIVITIES} cta="Join the team" onCta={() => go('Membership')} />;
}

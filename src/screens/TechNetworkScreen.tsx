import useGo from '../hooks/useGo';
import React from 'react';
import InfoScreen from './InfoScreen';
import { TECH_ACTIVITIES } from '../data/content';

export default function TechNetworkScreen() {
  const go = useGo();
  return <InfoScreen title="Tech & Business Network"
    intro="Meet companies, start-ups, employees and IT professionals, discover business opportunities and develop project and product ideas together."
    activities={TECH_ACTIVITIES} cta="See events" onCta={() => go('Events')} />;
}

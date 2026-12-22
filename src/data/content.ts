import { ASSOCIATION as A } from '../constants/config';
import type { NavItem, Feature, EventItem } from '../types';
const img = {
  ev1: require('../../assets/images/ev1.png'),
  ev2: require('../../assets/images/ev2.png'),
  ev3: require('../../assets/images/ev3.png'),
};

export const NAV: NavItem[] = [
  { label: 'Home', route: 'Home' }, 
  { label: 'About', route: 'About' },
  { label: 'Tech Network', route: 'TechNetwork' },
   { label: 'Cricket', route: 'Cricket' },
  { label: 'Events', route: 'Events' },
   { label: 'Membership', route: 'Membership' },
  { label: 'Contact', route: 'Contact' },
];

export const FEATURES: Feature[] = [
  { icon: 'laptop', title: 'Tech & Business Network', text: 'Connect with industry leaders, startups and professionals.', route: 'TechNetwork' },
  { icon: 'cricket', title: 'Cricket Community', text: 'Training, play and tournaments.', route: 'Cricket' },
  { icon: 'calendar-star', title: 'Events & Hackathons', text: 'Join workshops, meetups and innovation challenges.', route: 'Events' },
];

export const EVENTS: EventItem[] = [
  { id: 'meetup', title: 'Tech Networking Meetup', type: 'Networking', image: img.ev1, place: 'Wiesbaden', blurb: 'Meet companies, start-ups, employees and IT professionals and exchange project and product ideas.' },
  { id: 'cricket', title: 'Cricket Training Session', type: 'Cricket', image: img.ev2, place: 'Wiesbaden', blurb: 'Training sessions and friendly matches of our cricket department.' },
  { id: 'hack', title: 'Hackathon Challenge', type: 'Hackathon', image: img.ev3, place: 'Wiesbaden', blurb: 'Build something together in a hands-on innovation challenge.' },
];

// Statutes § 2 (2): how the association realises its purpose
export const TECH_ACTIVITIES = [
  'Networking and professional events, entrepreneur meetings, meetups, workshops and hackathons',
  'An exchange forum for project and product ideas between members and partners',
  'Cooperation with companies, universities, other associations and institutions',
];
export const CRICKET_ACTIVITIES = [
  'Building, maintaining and promoting a cricket team (cricket department)',
  'Training sessions, friendly matches and tournaments',
  `Cooperation with sports associations, in particular the ${A.partner}`,
];

export const MEMBERSHIP_POINTS = [
  'Open to every natural person, regardless of origin, nationality or religion',
  'The board decides on admission after a written application',
  'Pay by bank transfer or SEPA direct debit',
  'Resignation in writing, three months to the end of a calendar year',
];

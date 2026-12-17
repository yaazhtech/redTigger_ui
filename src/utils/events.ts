import type { ClubEvent, EventItem } from '../types';

const IMG = {
  meetup: require('../../assets/images/ev1.png'),
  cricket: require('../../assets/images/ev2.png'),
  hack: require('../../assets/images/ev3.png'),
};
export const eventImage = (type: string) => {
  const t = type.toLowerCase();
  return t.includes('cricket') ? IMG.cricket : t.includes('hack') ? IMG.hack : IMG.meetup;
};
export const toEventItem = (e: ClubEvent): EventItem => ({ ...e, image: eventImage(e.type) });

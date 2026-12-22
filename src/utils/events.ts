import type {
  ApiClubEvent,
  EventItem,
} from '../types';

const IMG = {
  meetup: require('../../assets/images/ev1.png'),
  cricket: require('../../assets/images/ev2.png'),
  hack: require('../../assets/images/ev3.png'),
};

export const eventImage = (type: string) => {

  const t = type.toLowerCase();

  if (t.includes('cricket')) {
    return IMG.cricket;
  }

  if (t.includes('hack')) {
    return IMG.hack;
  }

  return IMG.meetup;
};

export const toEventItem = (
  event: ApiClubEvent
): EventItem => ({

  id: event.eventId,
  title: event.title,
  type: event.type,
  place: event.place,
  blurb: event.description ?? '',
  startsAt: event.date,
  membersOnly: event.membersOnly,
  image: eventImage(event.type),

});
import { nextWeekdayAt } from '@/utils/date';

import type { ChatData, ChatEvent, MemberId, Message, Poll, SharedContact } from '../types';
import { type BundledImageKey, bundledImage } from './bundledImages';

const FRIDAY = 5;
const SATURDAY = 6;

/** Local-time timestamp for `hh:mm` on the day `daysAgo` days before `now`. */
function dayAt(now: number, daysAgo: number, time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  const date = new Date(now);
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hours, minutes, 0, 0);
  return date.getTime();
}

/** Collects messages for one day at a time, so the script below reads like the chat itself. */
function createScript(now: number) {
  const data: ChatData = { messages: [], polls: {} };
  const add = (message: Message) => data.messages.push(message);

  const day = (daysAgo: number) => {
    /** Fields every message shares. Only messages that get quoted need a readable `key`. */
    const base = (time: string, senderId: MemberId, key = String(data.messages.length)) => ({
      id: `history-${key}`,
      senderId,
      createdAt: dayAt(now, daysAgo, time),
    });

    return {
      say: (
        time: string,
        senderId: MemberId,
        text: string,
        { key, replyTo }: { key?: string; replyTo?: string } = {},
      ) =>
        add({
          ...base(time, senderId, key),
          kind: 'text',
          text,
          replyToId: replyTo && `history-${replyTo}`,
        }),
      photo: (time: string, senderId: MemberId, image: BundledImageKey, caption: string) =>
        add({ ...base(time, senderId), kind: 'image', image: { source: bundledImage(image), caption } }),
      contact: (time: string, senderId: MemberId, contact: SharedContact) =>
        add({ ...base(time, senderId), kind: 'contact', contact }),
      event: (time: string, senderId: MemberId, event: ChatEvent) =>
        add({ ...base(time, senderId), kind: 'event', event }),
      /** A poll that has already ended. */
      endedPoll: (time: string, senderId: MemberId, poll: Omit<Poll, 'closesAt' | 'status'>) => {
        data.polls[poll.id] = { ...poll, closesAt: dayAt(now, daysAgo, '22:00'), status: 'closed' };
        add({ ...base(time, senderId), kind: 'poll', pollId: poll.id });
      },
    };
  };

  return { data, day };
}

/**
 * The week of planning that leads up to today's conversation.
 * The current user ('me') runs the show: they ask, poll, schedule and share contacts.
 */
export function createHistory(now: number): ChatData {
  const { data, day } = createScript(now);

  const idea = day(6);
  idea.say('19:02', 'me', "Okay, I'm planning a hike this Saturday. Who's in? 🥾");
  idea.say('19:05', 'sol', "I'm in!");
  idea.say('19:06', 'bea', 'Yes please, I need to get out of the city');
  idea.say('19:07', 'jonah', 'I said yes before you finished typing');
  idea.say('19:10', 'me', 'Mireille, Tavi, you two free?');
  idea.say('19:12', 'mireille', "Free! Nothing crazy though, let's keep it under 8 miles", { key: 'under-8' });
  idea.say('19:13', 'me', 'Deal, under 8 miles', { replyTo: 'under-8' });
  idea.say('19:20', 'tavi', "I'm in too, but I can only do the morning");
  idea.say('19:22', 'me', "Morning it is. I'll put together some trail options tomorrow");

  const trail = day(5);
  trail.say('08:15', 'me', 'Found three good ones. Vote by tonight please 🙏');
  trail.endedPoll('08:16', 'me', {
    id: 'poll-trail',
    question: 'Which trail?',
    options: [
      { id: 'trail-ridge', label: 'Ridge Loop' },
      { id: 'trail-cedar', label: 'Cedar Falls' },
      { id: 'trail-lakeshore', label: 'Lakeshore' },
    ],
    votes: {
      me: 'trail-ridge',
      mireille: 'trail-ridge',
      bea: 'trail-ridge',
      jonah: 'trail-ridge',
      sol: 'trail-cedar',
      tavi: 'trail-cedar',
    },
  });
  trail.say('08:17', 'sol', "Cedar Falls is gorgeous but it's packed on weekends");
  trail.photo('08:18', 'sol', 'cedar-falls', 'Cedar Falls last spring');
  trail.say('08:30', 'tavi', 'Lakeshore is a bit long for a morning');
  trail.say('22:01', 'me', "Poll's closed, Ridge Loop wins! Bea, can you share the route on the day?", {
    key: 'ridge-wins',
  });
  trail.say('22:04', 'bea', 'On it', { replyTo: 'ridge-wins' });

  const invite = day(4);
  invite.say('18:30', 'me', "It's official. Tap Going so I have a headcount");
  invite.event('18:31', 'me', {
    title: 'Ridge Loop hike',
    startsAt: nextWeekdayAt(now, SATURDAY, 7, 30),
    location: 'Ridge Loop trailhead',
    rsvps: {
      me: 'going',
      mireille: 'going',
      jonah: 'going',
      tavi: 'going',
      bea: 'going',
      sol: 'going',
    },
  });
  invite.say('18:33', 'me', "7:30 is a placeholder, we'll vote on the start time closer to the day");
  invite.say('18:40', 'tavi', "How steep is it? Haven't hiked in a while 😅", { key: 'steep' });
  invite.say('18:44', 'bea', 'About 1,400 ft of climbing, mostly in the first half. Very doable', {
    replyTo: 'steep',
  });
  invite.photo('18:46', 'bea', 'ridge-view', 'The view from the top. Worth every step');
  invite.say('18:50', 'me', "We'll go at your pace Tavi, no rush");

  const gear = day(3);
  gear.say('07:50', 'me', 'Gear check! What is everyone missing?');
  gear.say('07:55', 'jonah', 'Trekking poles. I wore mine out', { key: 'poles' });
  gear.say('08:02', 'mireille', "I have two pairs, I'll bring the extra", { replyTo: 'poles' });
  gear.say('13:20', 'sol', "Don't forget sunscreen, the ridge has no shade");
  gear.say('13:26', 'me', 'Called the ranger station, the trail is open. Save their number just in case');
  gear.contact('13:27', 'me', { name: 'Ranger Station', phone: '+1 303 555 0142' });
  gear.say('13:31', 'mireille', 'You think of everything');

  const food = day(2);
  food.say('12:10', 'me', 'Next up: food');
  food.endedPoll('12:11', 'me', {
    id: 'poll-lunch',
    question: 'Lunch at the top?',
    options: [
      { id: 'lunch-sandwiches', label: 'Sandwiches' },
      { id: 'lunch-own', label: 'Bring your own' },
    ],
    votes: {
      me: 'lunch-sandwiches',
      mireille: 'lunch-sandwiches',
      jonah: 'lunch-sandwiches',
      sol: 'lunch-sandwiches',
      tavi: 'lunch-sandwiches',
      bea: 'lunch-own',
    },
  });
  food.say('17:30', 'tavi', 'Forecast says 40% chance of rain in the afternoon 🌧️', { key: 'rain' });
  food.say('17:33', 'me', "Then we start early and we're off the ridge by 1", { replyTo: 'rain' });
  food.say('22:02', 'me', "Sandwiches it is, I'll make them for everyone. Come help me pack on Friday?");
  food.event('22:03', 'me', {
    title: 'Packing night',
    startsAt: nextWeekdayAt(now, FRIDAY, 19),
    location: 'My place',
    rsvps: { me: 'going', sol: 'going', jonah: 'going', bea: 'notGoing' },
  });
  food.say('22:04', 'jonah', "I'm outside");
  food.say('22:05', 'me', "Jonah it's not Friday");

  const finalDetails = day(1);
  finalDetails.say('09:10', 'me', 'Who can drive on Saturday?', { key: 'drivers' });
  finalDetails.say('09:12', 'bea', 'I can if we need a second car', { replyTo: 'drivers' });
  finalDetails.photo('09:15', 'jonah', 'trailhead-deer', 'Met this one at the trailhead last time');
  finalDetails.say('18:20', 'me', "Booked us a table for after. We'll have earned it");
  finalDetails.event('18:21', 'me', {
    title: 'Post-hike dinner',
    startsAt: nextWeekdayAt(now, SATURDAY, 18, 30),
    location: "Juniper's, Main St",
    rsvps: { me: 'going', mireille: 'going', bea: 'going', sol: 'going', tavi: 'notGoing' },
  });
  finalDetails.contact('18:22', 'me', { name: "Juniper's", phone: '+1 303 555 0178' });
  finalDetails.say('18:45', 'me', 'Last thing is the start time. Tavi, can you put up a poll tomorrow?', {
    key: 'start-poll',
  });
  finalDetails.say('18:47', 'tavi', 'Will do, boss', { replyTo: 'start-poll' });
  finalDetails.say('22:15', 'mireille', 'Best organised hike ever. Packing my bag already');

  return data;
}

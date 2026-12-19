import type { FanRequest, UpcomingCall } from '@/features/calls/types'

export const REQUESTS: FanRequest[] = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    first: 'Priya',
    pronoun: 'her',
    person: 'priya',
    initial: 'P',
    handle: '@priya.wellness',
    history: 'First-time booking',
    fanSince: 'Aug 2026',
    kind: 'video',
    minutes: 30,
    price: '₹1,500',
    respondIn: '22h',
    dateLabel: 'Thu, Oct 8',
    dayShort: 'THU',
    dayNum: 8,
    timeRange: '4:00 – 4:30 PM',
    startTime: '4:00 PM',
    conflict: true,
    message: 'Excited to chat about my wellness routine — first time booking!',
    longMessage:
      'Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    first: 'Rohan',
    pronoun: 'his',
    person: 'rohan',
    initial: 'R',
    handle: '@rohan.lifts',
    history: 'Booked 2 calls before',
    fanSince: 'Mar 2026',
    kind: 'voice',
    minutes: 15,
    price: '₹800',
    respondIn: '40h',
    dateLabel: 'Fri, Oct 9',
    dayShort: 'FRI',
    dayNum: 9,
    timeRange: '11:00 – 11:15 AM',
    startTime: '11:00 AM',
    conflict: false,
    message: 'Quick fitness Q&A, following up on your last reel.',
    longMessage: 'Quick fitness Q&A, following up on your last reel.',
  },
]

export const UPCOMING: UpcomingCall[] = [
  {
    id: 'kabir',
    name: 'Kabir Singh',
    first: 'Kabir',
    person: 'kabir',
    initial: 'K',
    dateLabel: 'Mon, Oct 5',
    dayShort: 'TODAY',
    dayNum: 5,
    timeRange: '4:00 – 4:30 PM',
    startTime: '4:00 PM',
    kind: 'video',
    minutes: 30,
    price: '₹1,500',
  },
  {
    id: 'ananya',
    name: 'Ananya Rao',
    first: 'Ananya',
    person: 'ananya',
    initial: 'A',
    dateLabel: 'Wed, Oct 7',
    dayShort: 'WED',
    dayNum: 7,
    timeRange: '6:00 – 6:15 PM',
    startTime: '6:00 PM',
    kind: 'voice',
    minutes: 15,
    price: '₹800',
  },
  {
    id: 'meera',
    name: 'Meera Iyer',
    first: 'Meera',
    person: 'meera',
    initial: 'M',
    dateLabel: 'Sat, Oct 10',
    dayShort: 'SAT',
    dayNum: 10,
    timeRange: '12:00 – 12:30 PM',
    startTime: '12:00 PM',
    kind: 'video',
    minutes: 30,
    price: '₹1,500',
  },
]

export const LIVE_CALL_ID = 'kabir'

export const LIVE_CALL_OPENS_AT = UPCOMING[0].startTime

export const BRAND_REQUESTS = 2

export const BRAND_CALLS_THIS_WEEK = 2

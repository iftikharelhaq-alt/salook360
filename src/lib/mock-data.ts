
import { Routine, Post, User } from './types';

export const mockRoutines: Routine[] = [
  {
    id: '1',
    title: 'Morning Spiritual Boost',
    steps: [
      { id: '1-1', text: 'Perform Fajr prayer', completed: true },
      { id: '1-2', text: 'Read a page of the Quran', completed: true },
      { id: '1-3', text: 'Morning Dhikr (remembrance)', completed: false },
      { id: '1-4', text: 'Set intentions for the day', completed: false },
    ],
  },
  {
    id: '2',
    title: 'Productive Afternoon',
    steps: [
      { id: '2-1', text: 'Perform Dhuhr prayer', completed: false },
      { id: '2-2', text: 'Work on a personal project for 30 minutes', completed: false },
      { id: '2-3', text: 'Take a 10-minute walk', completed: false },
    ],
  },
  {
    id: '3',
    title: 'Evening Wind-down',
    steps: [
      { id: '3-1', text: 'Perform Maghrib prayer', completed: true },
      { id: '3-2', text: 'Family time / connect with loved ones', completed: false },
      { id: '3-3', text: 'Journaling and reflection', completed: false },
      { id: '3-4', text: 'Perform Isha prayer', completed: false },
    ],
  },
];

const mockUsers: User[] = [
    { id: 'u1', name: 'Aisha Ahmed', avatarUrl: 'https://picsum.photos/seed/avatar1/100/100' },
    { id: 'u2', name: 'Bilal Khan', avatarUrl: 'https://picsum.photos/seed/avatar2/100/100' },
    { id: 'u3', name: 'Fatima Zahra', avatarUrl: 'https://picsum.photos/seed/avatar3/100/100' },
    { id: 'u4', name: 'Yusuf Ali', avatarUrl: 'https://picsum.photos/seed/avatar4/100/100' },
];

export const mockFeed: Post[] = [
    {
        id: 'p1',
        user: mockUsers[0],
        content: 'Alhamdulillah, completed my morning routine. Starting the day with prayer and reflection makes such a difference.',
        timestamp: '2 hours ago',
        likes: 15,
    },
    {
        id: 'p2',
        user: mockUsers[1],
        content: 'Struggled with focus today but managed to get my afternoon tasks done. The "Productive Afternoon" routine on SALOOK360 really helps structure my time.',
        timestamp: '5 hours ago',
        likes: 8,
    },
    {
        id: 'p3',
        user: mockUsers[2],
        content: 'The daily Sunnah tip was about smiling today. A simple reminder that brightened my interactions. JazakAllah Khair for this app!',
        timestamp: '1 day ago',
        likes: 22,
    },
    {
        id: 'p4',
        user: mockUsers[3],
        content: "Just created a new routine for learning Arabic using the AI generator. The steps look great! Let's see how it goes. #Sālook360",
        timestamp: '2 days ago',
        likes: 12,
    },
];

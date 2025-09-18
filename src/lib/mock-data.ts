

import type { Routine, Post, User, Pillar, Challenge, ChallengeCategory, BuddyRequest } from './types';
import { HandHeart, Smile, BookOpen, Users, Droplets, Bird, Briefcase } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const mockUsers: User[] = [
    { id: 'u1', name: 'Aisha Ahmed', avatarUrl: 'https://picsum.photos/seed/avatar1/100/100' },
    { id: 'u2', name: 'Bilal Khan', avatarUrl: 'https://picsum.photos/seed/avatar2/100/100' },
    { id: 'u3', name: 'Fatima Zahra', avatarUrl: 'https://picsum.photos/seed/avatar3/100/100' },
    { id: 'u4', name: 'Yusuf Ali', avatarUrl: 'https://picsum.photos/seed/avatar4/100/100' },
    { 
      id: 'u5', 
      name: 'Salookians', 
      avatarUrl: 'https://picsum.photos/seed/user-avatar/100/100', 
      buddies: [
        { id: 'u2', name: 'Bilal Khan', avatarUrl: 'https://picsum.photos/seed/avatar2/100/100' },
        { id: 'u1', name: 'Aisha Ahmed', avatarUrl: 'https://picsum.photos/seed/avatar1/100/100' },
      ]
    },
];


export const mockTemplates: Routine[] = [
  {
    id: 't1',
    title: 'Morning Athkar',
    description: 'Start your day with remembrance of Allah.',
    pillar: 'Faith',
    isTemplate: true,
    creatorId: 'u1',
    steps: [
      { id: 't1-1', text: 'Recite Ayat al-Kursi', completed: false },
      { id: 't1-2', text: 'Say "SubhanAllah", "Alhamdulillah", "Allahu Akbar" (33 times each)', completed: false },
      { id: 't1-3', text: 'Recite morning supplications (e.g., from Hisnul Muslim)', completed: false },
      { id: 't1-4', text: 'Set a positive intention for the day', completed: false },
    ],
  },
  {
    id: 't2',
    title: 'Prophetic Diet Basics',
    description: 'Embrace a healthier lifestyle with Sunnah-inspired eating habits.',
    pillar: 'Fitness',
    isTemplate: true,
    creatorId: 'u2',
    steps: [
      { id: 't2-1', text: 'Start meals with "Bismillah"', completed: false },
      { id: 't2-2', text: 'Eat with your right hand', completed: false },
      { id: 't2-3', text: 'Incorporate dates, honey, and olives into your diet', completed: false },
      { id: 't2-4', text: 'Practice mindful eating, filling 1/3 stomach for food, 1/3 for water, 1/3 for air', completed: false },
      { id: 't2-5', text: 'Avoid overeating', completed: false },
    ],
  },
  {
    id: 't3',
    title: '7-Day Quran Habit',
    description: 'Build a consistent relationship with the Quran.',
    pillar: 'Faith',
    isTemplate: true,
    creatorId: 'u3',
    steps: [
      { id: 't3-1', text: 'Day 1: Read Surah Al-Fatihah with translation', completed: false },
      { id: 't3-2', text: 'Day 2: Read first 5 verses of Surah Al-Baqarah', completed: false },
      { id: 't3-3', text: 'Read a page from a Juz you enjoy', completed: false },
      { id: 't3-4', text: 'Listen to a short Quran recitation', completed: false },
      { id: 't3-5', text: 'Reflect on one verse that stood out to you', completed: false },
      { id: 't3-6', text: 'Learn the meaning of a new Arabic word from the Quran', completed: false },
      { id: 't3-7', text: 'Share what you learned with a friend or family member', completed: false },
    ],
  },
   {
    id: 't4',
    title: 'Digital Detox',
    description: 'Reduce screen time and increase mindfulness.',
    pillar: 'Focus',
    isTemplate: true,
    creatorId: 'u4',
    steps: [
      { id: 't4-1', text: 'No phone for the first hour of the day', completed: false },
      { id: 't4-2', text: 'Set a 30-minute time limit for social media', completed: false },
      { id: 't4-3', text: 'Turn off non-essential notifications', completed: false },
      { id: 't4-4', text: 'Read a physical book for 15 minutes', completed: false },
    ],
  },
];


export const mockRoutines: Routine[] = [
  {
    id: '1',
    title: 'Daily Salah',
    pillar: 'Faith',
    steps: [
      { id: '1-1', text: 'Fajr', completed: true },
      { id: '1-9', text: 'Ishraaq (Optional)', completed: false },
      { id: '1-6', text: 'Chasht (Optional)', completed: false },
      { id: '1-2', text: 'Dhuhr', completed: true },
      { id: '1-3', text: 'Asr', completed: false },
      { id: '1-4', text: 'Maghrib', completed: false },
      { id: '1-7', text: 'Awabeen (Optional)', completed: false },
      { id: '1-5', text: 'Isha', completed: false },
      { id: '1-8', text: 'Tahajjud (Optional)', completed: false },
    ],
  },
  {
    id: '4',
    title: 'Water Intake',
    pillar: 'Fitness',
    steps: [
      { id: '4-1', text: 'Glass 1', completed: true },
      { id: '4-2', text: 'Glass 2', completed: true },
      { id: '4-3', text: 'Glass 3', completed: false },
      { id: '4-4', text: 'Glass 4', completed: false },
      { id: '4-5', text: 'Glass 5', completed: false },
      { id: '4-6', text: 'Glass 6', completed: false },
      { id: '4-7', text: 'Glass 7', completed: false },
      { id: '4-8', text: 'Glass 8', completed: false },
    ]
  },
  {
    id: '2',
    title: 'Daily Steps Goal',
    pillar: 'Fitness',
    steps: [
      { id: '2-1', text: 'Morning walk (15 mins)', completed: true },
      { id: '2-2', text: 'Walk during lunch break (10 mins)', completed: false },
      { id: '2-3', text: 'Evening stroll (20 mins)', completed: false },
    ],
  },
  {
    id: '3',
    title: 'Deep Work Tips',
    pillar: 'Focus',
    steps: [
      { id: '3-1', text: 'Eliminate distractions: silence your phone & notifications.', completed: false },
      { id: '3-2', text: 'Use the Pomodoro Technique (25 min work, 5 min break).', completed: false },
      { id: '3-3', text: 'Clearly define your single most important task.', completed: false },
      { id: '3-4', text: 'Schedule your deep work sessions in your calendar.', completed: false },
    ],
  },
  {
    id: '5',
    title: "Today's To-Do List",
    pillar: 'Focus',
    steps: [
      { id: '5-1', text: 'Plan your top 3 priorities', completed: false },
      { id: '5-2', text: 'Review yesterday\'s accomplishments', completed: false },
      { id: '5-3', text: 'Tidy up your workspace for 5 minutes', completed: false },
    ],
  },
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
        content: 'Struggled with focus today but managed to get my afternoon tasks done. The "Deep Work Session" routine on SALOOK360 really helps.',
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
        content: "Just copied the 'Prophetic Diet Basics' template. Excited to start this journey! #Sālook360 #SunnahHealth",
        timestamp: '2 days ago',
        likes: 12,
    },
];

export const challengeIcons: { [key: string]: LucideIcon } = {
    Smile,
    HandHeart,
    BookOpen,
    Users,
    Droplets,
    Bird,
    Briefcase,
};

export const mockChallenges: Challenge[] = [
    {
        id: 'c1',
        title: '7-Day Smile Challenge',
        description: 'Make a conscious effort to smile at 3 people every day for a week.',
        category: 'Good Deeds',
        goal: 7,
        unit: 'days',
        icon: 'Smile',
    },
    {
        id: 'c2',
        title: 'Give Charity',
        description: 'Donate to a cause you care about once this week.',
        category: 'Good Deeds',
        goal: 1,
        unit: 'time',
        icon: 'HandHeart',
    },
    {
        id: 'c5',
        title: 'Donate Blood, Save a Life',
        description: 'Participate in a blood donation drive or visit a local blood bank.',
        category: 'Social Impact',
        goal: 1,
        unit: 'donation',
        icon: 'Droplets'
    },
    {
        id: 'c6',
        title: 'Help a Stray Animal',
        description: 'Provide food and water for a street animal or bird.',
        category: 'Good Deeds',
        goal: 1,
        unit: 'act',
        icon: 'Bird'
    },
    {
        id: 'c7',
        title: 'Share a Job Opportunity',
        description: 'Help someone in your network by sharing a relevant job opening.',
        category: 'Social Impact',
        goal: 1,
        unit: 'share',
        icon: 'Briefcase',
    },
    {
        id: 'c8',
        title: 'Mentor a Job Seeker',
        description: 'Offer to review a resume or conduct a mock interview for someone looking for a job.',
        category: 'Community Wellness',
        goal: 1,
        unit: 'person',
        icon: 'Users',
    },
    {
        id: 'c3',
        title: 'Read a Book Together',
        description: 'Start a book club with a friend or family member.',
        category: 'Community Wellness',
        goal: 1,
        unit: 'book',
        icon: 'BookOpen'
    },
    {
        id: 'c4',
        title: 'Community Cleanup',
        description: 'Organize or join a local cleanup event.',
        category: 'Social Impact',
        goal: 1,
        unit: 'event',
        icon: 'Users',
    }
];

export const challengeCategories: {title: ChallengeCategory, description: string, icon: LucideIcon, href: string}[] = [
    {
        title: 'Good Deeds',
        description: 'Small acts, big rewards. Spread kindness every day.',
        icon: HandHeart,
        href: '/challenges/good-deeds'
    },
    {
        title: 'Social Impact',
        description: 'Contribute to your community and make a difference.',
        icon: Users,
        href: '/challenges/social-impact'
    },
    {
        title: 'Community Wellness',
        description: 'Join group activities focused on health and well-being.',
        icon: BookOpen,
        href: '/challenges/community-wellness'
    }
];

export const mockBuddyRequests: BuddyRequest[] = [
    {
        id: 'br1',
        from: mockUsers[3],
        status: 'pending'
    },
     {
        id: 'br2',
        from: mockUsers[0],
        status: 'pending'
    }
]

export const mockSharedRoutine: Routine = {
    id: 'sr1',
    title: '7-Day Quran Habit',
    pillar: 'Faith',
    creatorId: 'u3',
    steps: [
      { id: 'sr1-1', text: 'Day 1: Read Surah Al-Fatihah with translation', completed: true },
      { id: 'sr1-2', text: 'Day 2: Read first 5 verses of Surah Al-Baqarah', completed: true },
      { id: 'sr1-3', text: 'Read a page from a Juz you enjoy', completed: true },
      { id: 'sr1-4', text: 'Listen to a short Quran recitation', completed: false },
      { id: 'sr1-5', text: 'Reflect on one verse that stood out to you', completed: false },
      { id: 'sr1-6', text: 'Learn the meaning of a new Arabic word from the Quran', completed: false },
      { id: 'sr1-7', text: 'Share what you learned with a friend or family member', completed: false },
    ],
}

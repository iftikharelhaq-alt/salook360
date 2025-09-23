
import type { Routine, Post, User, Pillar, Challenge, ChallengeCategory, BuddyRequest, SharedRoutine } from './types';
import { HandHeart, Smile, BookOpen, Users, Droplets, Bird, Briefcase, Shield } from 'lucide-react';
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
         { id: 'u4', name: 'Yusuf Ali', avatarUrl: 'https://picsum.photos/seed/avatar4/100/100' },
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
      { id: 't1-1', text: 'Recite Ayat al-Kursi' },
      { id: 't1-2', text: 'Say "SubhanAllah", "Alhamdulillah", "Allahu Akbar" (33 times each)' },
      { id: 't1-3', text: 'Recite morning supplications (e.g., from Hisnul Muslim)' },
      { id: 't1-4', text: 'Set a positive intention for the day' },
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
      { id: 't2-1', text: 'Start meals with "Bismillah"' },
      { id: 't2-2', text: 'Eat with your right hand' },
      { id: 't2-3', text: 'Incorporate dates, honey, and olives into your diet' },
      { id: 't2-4', text: 'Practice mindful eating, filling 1/3 stomach for food, 1/3 for water, 1/3 for air' },
      { id: 't2-5', text: 'Avoid overeating' },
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
      { id: 't4-1', text: 'No phone for the first hour of the day' },
      { id: 't4-2', text: 'Set a 30-minute time limit for social media' },
      { id: 't4-3', text: 'Turn off non-essential notifications' },
      { id: 't4-4', text: 'Read a physical book for 15 minutes' },
    ],
  },
    {
    id: 'sr1',
    titleKey: 'quranHabitChallengeTitle',
    pillar: 'Faith',
    creatorId: 'u3',
    description: 'Build a consistent relationship with the Quran over 7 days with a buddy.',
    isTemplate: true,
    steps: [
      { id: 'sr1-1', textKey: 'quranHabitDay1' },
      { id: 'sr1-2', textKey: 'quranHabitDay2' },
      { id: 'sr1-3', textKey: 'quranHabitDay3' },
      { id: 'sr1-4', textKey: 'quranHabitDay4' },
      { id: 'sr1-5', textKey: 'quranHabitDay5' },
      { id: 'sr1-6', textKey: 'quranHabitDay6' },
      { id: 'sr1-7', textKey: 'quranHabitDay7' },
    ],
  }
];


export const mockRoutines: Routine[] = [
  {
    id: '1',
    titleKey: 'dailySalah',
    pillar: 'Faith',
    steps: [
      { id: '1-1', textKey: 'fajr' },
      { id: '1-9', textKey: 'ishraaq' },
      { id: '1-6', textKey: 'chasht' },
      { id: '1-2', textKey: 'dhuhr' },
      { id: '1-3', textKey: 'asr' },
      { id: '1-4', textKey: 'maghrib' },
      { id: '1-7', textKey: 'awabeen' },
      { id: '1-5', textKey: 'isha' },
      { id: '1-8', textKey: 'tahajjud' },
    ],
  },
  {
    id: '4',
    titleKey: 'waterIntake',
    pillar: 'Fitness',
    steps: [
      { id: '4-1', textKey: 'waterGlass' },
      { id: '4-2', textKey: 'waterGlass' },
      { id: '4-3', textKey: 'waterGlass' },
      { id: '4-4', textKey: 'waterGlass' },
      { id: '4-5', textKey: 'waterGlass' },
      { id: '4-6', textKey: 'waterGlass' },
      { id: '4-7', textKey: 'waterGlass' },
      { id: '4-8', textKey: 'waterGlass' },
    ]
  },
  {
    id: '2',
    titleKey: 'dailyStepsGoal',
    pillar: 'Fitness',
    steps: [
      { id: '2-1', textKey: 'morningWalk' },
      { id: '2-2', textKey: 'lunchBreakWalk' },
      { id: '2-3', textKey: 'eveningStroll' },
    ],
  },
  {
    id: '3',
    titleKey: 'deepWorkTips',
    pillar: 'Focus',
    steps: [
      { id: '3-1', textKey: 'eliminateDistractions' },
      { id: '3-2', textKey: 'usePomodoro' },
      { id: '3-3', textKey: 'defineMostImportantTask' },
      { id: '3-4', textKey: 'scheduleDeepWork' },
    ],
  },
  {
    id: '5',
    titleKey: 'todaysToDoList',
    pillar: 'Focus',
    steps: [
      { id: '5-1', textKey: 'planTop3Priorities' },
      { id: '5-2', textKey: 'reviewYesterdaysAccomplishments' },
      { id: '5-3', textKey: 'tidyWorkspace' },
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
    Shield,
};

export const mockChallenges: Challenge[] = [
    {
        id: 'c1',
        titleKey: 'smileChallengeTitle',
        descriptionKey: 'smileChallengeDesc',
        category: 'Good Deeds',
        goal: 7,
        unit: 'days',
        icon: 'Smile',
    },
    {
        id: 'c2',
        titleKey: 'charityChallengeTitle',
        descriptionKey: 'charityChallengeDesc',
        category: 'Good Deeds',
        goal: 1,
        unit: 'time',
        icon: 'HandHeart',
    },
    {
        id: 'c5',
        titleKey: 'bloodDonationChallengeTitle',
        descriptionKey: 'bloodDonationChallengeDesc',
        category: 'Social Impact',
        goal: 1,
        unit: 'donation',
        icon: 'Droplets'
    },
    {
        id: 'c6',
        titleKey: 'animalCareChallengeTitle',
        descriptionKey: 'animalCareChallengeDesc',
        category: 'Good Deeds',
        goal: 1,
        unit: 'act',
        icon: 'Bird'
    },
    {
        id: 'c7',
        titleKey: 'jobShareChallengeTitle',
        descriptionKey: 'jobShareChallengeDesc',
        category: 'Social Impact',
        goal: 1,
        unit: 'share',
        icon: 'Briefcase',
    },
    {
        id: 'c8',
        titleKey: 'mentorChallengeTitle',
        descriptionKey: 'mentorChallengeDesc',
        category: 'Community Wellness',
        goal: 1,
        unit: 'person',
        icon: 'Users',
    },
    {
        id: 'c3',
        titleKey: 'bookClubChallengeTitle',
        descriptionKey: 'bookClubChallengeDesc',
        category: 'Community Wellness',
        goal: 1,
        unit: 'book',
        icon: 'BookOpen'
    },
    {
        id: 'c4',
        titleKey: 'cleanupChallengeTitle',
        descriptionKey: 'cleanupChallengeDesc',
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
    }
]

export const mockSharedRoutines: SharedRoutine[] = [
    // A routine proposed TO the current user ('u5'), waiting for action
    {
        id: 'shr-pending-for-me',
        routineId: 't2', // Prophetic Diet Basics
        proposerId: 'u1', // Proposed by Aisha
        proposeeId: 'u5', // Proposed to me
        status: 'pending',
        progress: {
            'u5': [],
            'u1': []
        }
    },
     // A routine proposed BY the current user ('u5') that is still pending
    {
        id: 'shr-sent-by-me-pending',
        routineId: 't4', // Digital Detox
        proposerId: 'u5', // Proposed by me
        proposeeId: 'u2', // Proposed to Bilal
        status: 'pending',
        progress: {
            'u5': [],
            'u2': []
        }
    },
    // An active routine with a buddy
    {
        id: 'shr-active',
        routineId: 'sr1', // 7-Day Quran Habit
        proposerId: 'u2', // Proposed by Bilal
        proposeeId: 'u5', // Proposed to me (and I accepted)
        status: 'active',
        progress: {
            'u5': [ // My progress
                { id: 'sr1-1', completed: true },
                { id: 'sr1-2', completed: true },
                { id: 'sr1-3', completed: false },
                { id: 'sr1-4', completed: false },
                { id: 'sr1-5', completed: false },
                { id: 'sr1-6', completed: false },
                { id: 'sr1-7', completed: false },
            ],
            'u2': [ // Bilal's progress
                { id: 'sr1-1', completed: true },
                { id: 'sr1-2', completed: true },
                { id: 'sr1-3', completed: true },
                { id: 'sr1-4', completed: true },
                { id: 'sr1-5', completed: false },
                { id: 'sr1-6', completed: false },
                { id: 'sr1-7', completed: false },
            ]
        }
    },
     // A second active routine with a different buddy
    {
        id: 'shr-active-2',
        routineId: 't2', // Prophetic Diet Basics
        proposerId: 'u5', // Proposed by me
        proposeeId: 'u1', // Proposed to Aisha
        status: 'active',
        progress: {
            'u5': [ // My progress for diet
                { id: 't2-1', completed: true },
                { id: 't2-2', completed: false },
                { id: 't2-3', completed: false },
                { id: 't2-4', completed: false },
                { id: 't2-5', completed: false },
            ],
            'u1': [ // Aisha's progress for diet
                { id: 't2-1', completed: true },
                { id: 't2-2', completed: true },
                { id: 't2-3', completed: true },
                { id: 't2-4', completed: false },
                { id: 't2-5', completed: false },
            ]
        }
    },
    // A routine proposed BY the current user ('u5') that was declined
    {
        id: 'shr-sent-declined',
        routineId: 't1', // Morning Athkar
        proposerId: 'u5', // Proposed by me
        proposeeId: 'u4', // Proposed to Yusuf
        status: 'declined',
        progress: {
            'u5': [],
            'u4': []
        }
    },
    // A completed routine
    {
        id: 'shr-completed',
        routineId: '2', // Daily Steps Goal
        proposerId: 'u5',
        proposeeId: 'u1',
        status: 'completed',
        progress: {
            'u5': [
                {id: '2-1', completed: true},
                {id: '2-2', completed: true},
                {id: '2-3', completed: true},
            ],
            'u1': [
                {id: '2-1', completed: true},
                {id: '2-2', completed: true},
                {id: '2-3', completed: true},
            ]
        }
    }
];

// Add the template routines to the main routines list for demonstration
if (!mockRoutines.find(r => r.id === 't2')) {
    mockRoutines.push(...mockTemplates.filter(t => t.id === 't2'));
}
if (!mockRoutines.find(r => r.id === 'sr1')) {
    mockRoutines.push(...mockTemplates.filter(t => t.id === 'sr1'));
}

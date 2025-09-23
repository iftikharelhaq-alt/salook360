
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
    id: 'founder-routine',
    title: "The Founder's Grind: Maximize Productivity",
    description: 'A routine for early-stage founders to stay sharp, focused, and balanced.',
    pillar: 'Focus',
    isTemplate: true,
    creatorId: 'u5',
    steps: [
      { id: 'fr-1', text: 'Fajr & Morning Adhkar to start with intention.' },
      { id: 'fr-2', text: 'Deep Work Block 1: Tackle the Most Important Task (90 mins).' },
      { id: 'fr-3', text: 'Quick Workout/Walk (30 mins) to energize.' },
      { id: 'fr-4', text: 'Dhuhr & Mindful Lunch Break (No screens).' },
      { id: 'fr-5', text: 'Deep Work Block 2: Investor/User outreach (90 mins).' },
      { id: 'fr-6', text: 'Asr & Strategic Review: Plan tomorrow’s MIT.' },
      { id: 'fr-7', text: 'Family/Downtime after Maghrib. Disconnect completely.' },
      { id: 'fr-8', text: 'Isha & Final journal entry to clear the mind for sleep.' },
    ],
  },
  {
    id: 'businessman-routine',
    title: "The Executive's Edge",
    description: 'For busy professionals to maintain peak performance and spiritual connection.',
    pillar: 'Focus',
    isTemplate: true,
    creatorId: 'u5',
    steps: [
      { id: 'br-1', text: 'Fajr, Quran reading (10 mins), and plan day’s top 3 priorities.' },
      { id: 'br-2', text: 'Review emails & delegate tasks (30 mins).' },
      { id: 'br-3', text: 'First meeting block (max 2 hours).' },
      { id: 'br-4', text: 'Dhuhr, followed by a 15-min walk outside.' },
      { id: 'br-5', text: 'Focused work on a key project (60 mins).' },
      { id: 'br-6', text: 'Asr, then handle calls and communications.' },
      { id: 'br-7', text: 'Commute with Islamic lecture/podcast after Maghrib.' },
      { id: 'br-8', text: 'Isha, followed by quality time with family.' },
    ],
  },
  {
    id: 'job-man-routine',
    title: "The Professional's Plan (9-to-5)",
    description: 'A balanced routine for professionals to excel at work and in life.',
    pillar: 'Focus',
    isTemplate: true,
    creatorId: 'u5',
    steps: [
      { id: 'jmr-1', text: 'Fajr, Adhkar, and a healthy breakfast.' },
      { id: 'jmr-2', text: 'Morning commute: Listen to something beneficial (Quran/podcast).' },
      { id: 'jmr-3', text: 'Prioritize tasks for the day upon arrival at work.' },
      { id: 'jmr-4', text: 'Dhuhr prayer on time, take a full lunch break away from the desk.' },
      { id: 'jmr-5', text: 'Afternoon work session with short breaks.' },
      { id: 'jmr-6', text: 'Asr prayer, then wrap up work and plan for the next day.' },
      { id: 'jmr-7', text: 'Post-work gym or home workout (45 mins) before/after Maghrib.' },
      { id: 'jmr-8', text: 'Isha, dinner, and an hour of screen-free relaxation before bed.' },
    ],
  },
  {
    id: 'student-routine',
    title: "The Scholar's Schedule",
    description: 'A student-focused routine to optimize learning and manage stress.',
    pillar: 'Focus',
    isTemplate: true,
    creatorId: 'u5',
    steps: [
      { id: 'sr-1', text: 'Fajr & 15 mins of Quran with translation.' },
      { id: 'sr-2', text: 'Review notes from yesterday before classes (20 mins).' },
      { id: 'sr-3', text: 'Attend classes with full attention, take effective notes.' },
      { id: 'sr-4', text: 'Dhuhr, have lunch, and take a 20-minute power nap.' },
      { id: 'sr-5', text: 'Dedicated study session (2-hour block) with Pomodoro technique.' },
      { id: 'sr-6', text: 'Asr, followed by physical activity (sports/walk).' },
      { id: 'sr-7', text: 'Maghrib, then work on assignments or group projects.' },
      { id: 'sr-8', text: 'Isha, then organize study materials for the next day and relax.' },
    ],
  },
  {
    id: 'homemaker-routine',
    title: "The Homemaker's Harmony",
    description: 'A routine to manage the home and prioritize personal well-being.',
    pillar: 'Faith',
    isTemplate: true,
    creatorId: 'u5',
    steps: [
      { id: 'hmr-1', text: 'Fajr, Adhkar, and enjoy a quiet cup of tea/coffee.' },
      { id: 'hmr-2', text: 'Morning Chores & Meal Prep (e.g., plan dinner).' },
      { id: 'hmr-3', text: 'Mid-morning: Personal development (read, online course, etc.) for 45 mins.' },
      { id: 'hmr-4', text: 'Dhuhr, followed by a 30-min home workout routine.' },
      { id: 'hmr-5', text: 'Run errands or manage household tasks.' },
      { id: 'hmr-6', text: 'Asr, then spend quality time on a hobby or with kids.' },
      { id: 'hmr-7', text: 'Maghrib prayer with the family.' },
      { id: 'hmr-8', text: 'Isha, then wind down with journaling or light reading.' },
    ],
  },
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
            ['u5']: [],
            ['u1']: []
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
            ['u5']: [],
            ['u2']: []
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
            ['u5']: [],
            ['u4']: []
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
    // mockRoutines.push(...mockTemplates.filter(t => t.id === 'sr1'));
}

    
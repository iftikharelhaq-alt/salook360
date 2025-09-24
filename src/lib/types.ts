
export type Pillar = 'Faith' | 'Fitness' | 'Focus';

export type Step = {
  id: string;
  text?: string;
  completed: boolean;
  textKey?: string;
  reminder?: {
    time: string;
    enabled: boolean;
  };
};

export type Routine = {
  id: string;
  title?: string;
  titleKey?: string;
  pillar: Pillar;
  steps: Omit<Step, 'completed'>[];
  isTemplate?: boolean;
  description?: string;
  creatorId?: string;
  duration?: number;
  reminderTime?: string;
};

export type User = {
  id: string;
  name: string;
  fullName?: string;
  dob?: Date;
  avatarUrl: string;
  bio?: string;
  focusPreference?: string;
  buddies?: User[];
};

export type Post = {
  id:string;
  user: User;
  content: string;
  timestamp: string;
  likes: number;
};

export type Milestone = {
  id: string;
  text: string;
  completed: boolean;
};

export type Goal = {
  title: string;
  progress: number;
  milestones: Milestone[];
};

export type ChallengeCategory = 'Good Deeds' | 'Social Impact' | 'Community Wellness';

export type Challenge = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  category: ChallengeCategory;
  goal: number;
  unit: string;
  icon: string;
};

export type Message = {
  id: string;
  senderId: string;
  recipientId: string;
  encryptedText: string;
  timestamp: Date;
  text?: string; // Decrypted text, only available on the client
  status: 'sent' | 'delivered' | 'read' | 'failed';
};

export type BuddyRequest = {
    id: string;
    from: User;
    status: 'pending' | 'accepted' | 'declined';
}

export type Language = 'English' | 'Arabic' | 'Urdu';

export type SharedRoutine = {
    id:string;
    routineId: string;
    proposerId: string;
    proposeeId: string;
    status: 'pending' | 'active' | 'completed' | 'declined';
    progress: {
        [userId: string]: Omit<Step, 'text' | 'textKey' | 'reminder'>[];
    };
};

    

    


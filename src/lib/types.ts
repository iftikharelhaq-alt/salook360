
export type Pillar = 'Faith' | 'Fitness' | 'Focus';

export type Step = {
  id: string;
  text: string;
  completed: boolean;
};

export type Routine = {
  id: string;
  title: string;
  pillar: Pillar;
  steps: Step[];
  isTemplate?: boolean;
  description?: string;
  creatorId?: string;
};

export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  bio?: string;
  focusPreference?: string;
};

export type Post = {
  id:string;
  user: User;
  content: string;
  timestamp: string;
  likes: number;
};

// User types
export interface User {
  id: string;
  telegramId: string;
  username: string;
  firstName: string;
  lastName?: string;
  avatar?: string;
  createdAt: Date;
}

// Couple types
export interface Couple {
  id: string;
  partnerA: User;
  partnerB: User;
  createdAt: Date;
  anniversaryDate?: Date;
  sharedDiary: DiaryEntry[];
  sharedCalendar: Task[];
}

// Task types
export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  location?: string;
  time?: string;
  assignedTo: 'partnerA' | 'partnerB' | 'both';
  status: 'pending' | 'completed' | 'rejected';
  completedAt?: Date;
  reward?: Reward;
  punishment?: Punishment;
}

export type TaskCategory = 'romantic' | '18+' | 'fun' | 'communication';

// Diary types
export interface DiaryEntry {
  id: string;
  authorId: string;
  content: string;
  mood: Mood;
  createdAt: Date;
  isShared: boolean;
}

export type Mood = 'happy' | 'loved' | 'excited' | 'calm' | 'thoughtful' | 'passionate';

// Reward/Punishment types
export interface Reward {
  id: string;
  type: 'points' | 'unlock' | 'bonus';
  value: number;
  description: string;
}

export interface Punishment {
  id: string;
  type: 'extra_task' | 'restriction' | 'challenge';
  description: string;
  duration?: number; // in hours
}

// Wheel of Fortune types
export interface WheelResult {
  category: TaskCategory;
  location: string;
  time: string;
  task: Task;
  reward?: Reward;
}

// Stats types
export interface UserStats {
  tasksCompleted: number;
  tasksRejected: number;
  totalPoints: number;
  streakDays: number;
  relationshipScore: number;
}

// Navigation types
export type PageRoute = 
  | '/onboarding'
  | '/hub'
  | '/profile'
  | '/couple'
  | '/wheel'
  | '/diary'
  | '/calendar'
  | '/games'
  | '/store'
  | '/settings'
  | '/task-modal';

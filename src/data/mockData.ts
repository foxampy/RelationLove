import { User, Couple, UserStats } from '../types';

// Mock current user (from Telegram)
export const currentUser: User = {
  id: 'user_1',
  telegramId: '123456789',
  username: 'alex_love',
  firstName: 'Александр',
  lastName: 'Иванов',
  avatar: 'https://placehold.co/200x200/FF4D6D/FFFFFF?text=A',
  createdAt: new Date('2024-01-15')
};

export const partnerUser: User = {
  id: 'user_2',
  telegramId: '987654321',
  username: 'maria_heart',
  firstName: 'Мария',
  lastName: 'Петрова',
  avatar: 'https://placehold.co/200x200/FF8FA3/FFFFFF?text=M',
  createdAt: new Date('2024-01-20')
};

export const mockCouple: Couple = {
  id: 'couple_1',
  partnerA: currentUser,
  partnerB: partnerUser,
  createdAt: new Date('2024-02-14'),
  anniversaryDate: new Date('2024-02-14'),
  sharedDiary: [],
  sharedCalendar: []
};

export const mockStats: UserStats = {
  tasksCompleted: 24,
  tasksRejected: 3,
  totalPoints: 1250,
  streakDays: 7,
  relationshipScore: 89
};

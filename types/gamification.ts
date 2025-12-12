// Gamification System Types

export interface Avatar {
  id: string;
  name: string;
  imageUrl: string;
  unlockLevel: number;
}

export interface AvatarAccessory {
  id: string;
  name: BilingualText;
  type: 'HAT' | 'GLASSES' | 'OUTFIT' | 'PET' | 'BACKGROUND';
  imageUrl: string;
  price: number; // Virtual coins
  unlockLevel?: number;
  isOwned?: boolean;
}

export interface Pet {
  id: string;
  name: BilingualText;
  species: string;
  imageUrl: string;
  level: number;
  xp: number;
  unlockLevel: number;
  abilities?: string[];
}

export interface Achievement {
  id: string;
  title: BilingualText;
  description: BilingualText;
  icon: string;
  category: 'STREAK' | 'MASTERY' | 'SPEED' | 'PERFECT' | 'MILESTONE' | 'SOCIAL';
  requirement: {
    type: string;
    value: number;
  };
  reward: {
    xp: number;
    coins: number;
    badge?: string;
  };
  unlockedAt?: Date;
  progress?: number; // 0-100
}

export interface DailyChallenge {
  id: string;
  date: string;
  title: BilingualText;
  description: BilingualText;
  tasks: {
    id: string;
    description: BilingualText;
    target: number;
    current: number;
    completed: boolean;
  }[];
  reward: {
    xp: number;
    coins: number;
  };
  expiresAt: Date;
}

export interface WeeklyChallenge extends DailyChallenge {
  weekNumber: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  avatar: string;
  xp: number;
  level: number;
  streak: number;
}

export interface Reward {
  id: string;
  type: 'XP' | 'COINS' | 'ITEM' | 'BADGE' | 'AVATAR';
  amount?: number;
  itemId?: string;
  message: BilingualText;
}

export interface StudentProgress {
  userId: string;
  totalXP: number;
  level: number;
  coins: number;
  streak: number;
  lastActiveDate: string;
  
  // Avatar & Customization
  currentAvatar: string;
  ownedAccessories: string[];
  equippedAccessories: string[];
  currentPet?: Pet;
  
  // Achievements
  achievements: Achievement[];
  badges: string[];
  
  // Stats
  totalLessonsCompleted: number;
  totalExercisesCompleted: number;
  averageAccuracy: number;
  totalTimeSpent: number; // minutes
  strongestTopics: string[];
  weakestTopics: string[];
  
  // Social
  friends: string[];
  classId?: string;
}

export interface BilingualText {
  en: string;
  vi: string;
}

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StudentProgress, Achievement, DailyChallenge } from '../types/gamification';
import { ExerciseResult } from '../types/exercise';

interface ProgressState {
  progress: StudentProgress | null;
  dailyChallenges: DailyChallenge[];
  
  // Actions
  initializeProgress: (userId: string) => void;
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  updateStreak: () => void;
  completeExercise: (result: ExerciseResult) => void;
  completeLesson: (lessonId: string, results: ExerciseResult[]) => void;
  unlockAchievement: (achievementId: string) => void;
  equipAccessory: (accessoryId: string) => void;
  updateDailyChallenges: () => void;
}

const calculateLevel = (xp: number): number => {
  // Level formula: level = floor(sqrt(xp / 100))
  return Math.floor(Math.sqrt(xp / 100)) + 1;
};

const getXPForNextLevel = (currentLevel: number): number => {
  return Math.pow(currentLevel, 2) * 100;
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: null,
      dailyChallenges: [],

      initializeProgress: (userId: string) => {
        const newProgress: StudentProgress = {
          userId,
          totalXP: 0,
          level: 1,
          coins: 100, // Starting coins
          streak: 0,
          lastActiveDate: new Date().toISOString().split('T')[0],
          currentAvatar: 'default-avatar',
          ownedAccessories: [],
          equippedAccessories: [],
          achievements: [],
          badges: [],
          totalLessonsCompleted: 0,
          totalExercisesCompleted: 0,
          averageAccuracy: 0,
          totalTimeSpent: 0,
          strongestTopics: [],
          weakestTopics: [],
          friends: [],
        };
        set({ progress: newProgress });
      },

      addXP: (amount: number) => {
        set((state) => {
          if (!state.progress) return state;
          
          const newXP = state.progress.totalXP + amount;
          const newLevel = calculateLevel(newXP);
          const leveledUp = newLevel > state.progress.level;

          return {
            progress: {
              ...state.progress,
              totalXP: newXP,
              level: newLevel,
            },
          };
        });
      },

      addCoins: (amount: number) => {
        set((state) => {
          if (!state.progress) return state;
          return {
            progress: {
              ...state.progress,
              coins: state.progress.coins + amount,
            },
          };
        });
      },

      spendCoins: (amount: number) => {
        const state = get();
        if (!state.progress || state.progress.coins < amount) {
          return false;
        }
        
        set((state) => ({
          progress: state.progress ? {
            ...state.progress,
            coins: state.progress.coins - amount,
          } : null,
        }));
        
        return true;
      },

      updateStreak: () => {
        set((state) => {
          if (!state.progress) return state;

          const today = new Date().toISOString().split('T')[0];
          const lastActive = state.progress.lastActiveDate;
          
          const lastDate = new Date(lastActive);
          const todayDate = new Date(today);
          const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

          let newStreak = state.progress.streak;
          
          if (diffDays === 0) {
            // Same day, no change
            newStreak = state.progress.streak;
          } else if (diffDays === 1) {
            // Consecutive day, increment
            newStreak = state.progress.streak + 1;
          } else {
            // Streak broken
            newStreak = 1;
          }

          return {
            progress: {
              ...state.progress,
              streak: newStreak,
              lastActiveDate: today,
            },
          };
        });
      },

      completeExercise: (result: ExerciseResult) => {
        set((state) => {
          if (!state.progress) return state;

          const newTotalExercises = state.progress.totalExercisesCompleted + 1;
          const currentAccuracy = state.progress.averageAccuracy;
          const newAccuracy = ((currentAccuracy * (newTotalExercises - 1)) + (result.isCorrect ? 100 : 0)) / newTotalExercises;

          return {
            progress: {
              ...state.progress,
              totalExercisesCompleted: newTotalExercises,
              averageAccuracy: Math.round(newAccuracy),
              totalTimeSpent: state.progress.totalTimeSpent + Math.ceil(result.timeSpent / 60),
            },
          };
        });
      },

      completeLesson: (lessonId: string, results: ExerciseResult[]) => {
        const totalXP = results.reduce((sum, r) => sum + r.xpEarned, 0);
        const accuracy = (results.filter(r => r.isCorrect).length / results.length) * 100;
        
        // Bonus XP for perfect score
        const bonusXP = accuracy === 100 ? Math.floor(totalXP * 0.5) : 0;
        
        get().addXP(totalXP + bonusXP);
        get().addCoins(Math.floor(totalXP / 10)); // 1 coin per 10 XP
        
        set((state) => {
          if (!state.progress) return state;
          return {
            progress: {
              ...state.progress,
              totalLessonsCompleted: state.progress.totalLessonsCompleted + 1,
            },
          };
        });
      },

      unlockAchievement: (achievementId: string) => {
        set((state) => {
          if (!state.progress) return state;
          
          const alreadyUnlocked = state.progress.achievements.some(a => a.id === achievementId);
          if (alreadyUnlocked) return state;

          // In real app, fetch achievement data from database
          const achievement: Achievement = {
            id: achievementId,
            title: { en: 'Achievement', vi: 'Thành tựu' },
            description: { en: 'You did it!', vi: 'Bạn đã làm được!' },
            icon: '🏆',
            category: 'MILESTONE',
            requirement: { type: 'lessons', value: 10 },
            reward: { xp: 100, coins: 50 },
            unlockedAt: new Date(),
          };

          get().addXP(achievement.reward.xp);
          get().addCoins(achievement.reward.coins);

          return {
            progress: {
              ...state.progress,
              achievements: [...state.progress.achievements, achievement],
            },
          };
        });
      },

      equipAccessory: (accessoryId: string) => {
        set((state) => {
          if (!state.progress) return state;
          
          const isOwned = state.progress.ownedAccessories.includes(accessoryId);
          if (!isOwned) return state;

          const isEquipped = state.progress.equippedAccessories.includes(accessoryId);
          
          return {
            progress: {
              ...state.progress,
              equippedAccessories: isEquipped
                ? state.progress.equippedAccessories.filter(id => id !== accessoryId)
                : [...state.progress.equippedAccessories, accessoryId],
            },
          };
        });
      },

      updateDailyChallenges: () => {
        // Generate daily challenges
        const today = new Date().toISOString().split('T')[0];
        
        const challenges: DailyChallenge[] = [
          {
            id: `daily-${today}-1`,
            date: today,
            title: { en: 'Complete 3 Lessons', vi: 'Hoàn thành 3 bài học' },
            description: { en: 'Finish any 3 lessons today', vi: 'Hoàn thành 3 bài học bất kỳ hôm nay' },
            tasks: [
              {
                id: 'task-1',
                description: { en: 'Complete lessons', vi: 'Hoàn thành bài học' },
                target: 3,
                current: 0,
                completed: false,
              },
            ],
            reward: { xp: 150, coins: 30 },
            expiresAt: new Date(new Date().setHours(23, 59, 59)),
          },
          {
            id: `daily-${today}-2`,
            date: today,
            title: { en: 'Perfect Score', vi: 'Điểm tuyệt đối' },
            description: { en: 'Get 100% on any lesson', vi: 'Đạt 100% ở bất kỳ bài học nào' },
            tasks: [
              {
                id: 'task-2',
                description: { en: 'Perfect lesson', vi: 'Bài học hoàn hảo' },
                target: 1,
                current: 0,
                completed: false,
              },
            ],
            reward: { xp: 200, coins: 50 },
            expiresAt: new Date(new Date().setHours(23, 59, 59)),
          },
        ];

        set({ dailyChallenges: challenges });
      },
    }),
    {
      name: 'progress-storage',
    }
  )
);

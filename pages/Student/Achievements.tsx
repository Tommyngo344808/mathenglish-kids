import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgressStore } from '../../stores/useProgressStore';
import { useUIStore } from '../../stores/useUIStore';
import { ACHIEVEMENTS } from '../../data/achievementsData';
import { Achievement } from '../../types/gamification';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { ArrowLeft, Trophy, Lock, Star, Flame, Zap, Target, Users } from 'lucide-react';

const Achievements: React.FC = () => {
  const navigate = useNavigate();
  const { progress } = useProgressStore();
  const language = useUIStore((state) => state.language);
  
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  if (!progress) return null;

  const categories = [
    { id: 'ALL', label: { en: 'All', vi: 'Tất cả' }, icon: Trophy },
    { id: 'STREAK', label: { en: 'Streak', vi: 'Chuỗi ngày' }, icon: Flame },
    { id: 'MASTERY', label: { en: 'Mastery', vi: 'Thành thạo' }, icon: Star },
    { id: 'SPEED', label: { en: 'Speed', vi: 'Tốc độ' }, icon: Zap },
    { id: 'MILESTONE', label: { en: 'Milestone', vi: 'Cột mốc' }, icon: Target },
    { id: 'SOCIAL', label: { en: 'Social', vi: 'Xã hội' }, icon: Users },
  ];

  const filteredAchievements = selectedCategory === 'ALL'
    ? ACHIEVEMENTS
    : ACHIEVEMENTS.filter(a => a.category === selectedCategory);

  const unlockedAchievements = progress.achievements;
  const unlockedCount = unlockedAchievements.length;
  const totalCount = ACHIEVEMENTS.length;
  const completionPercentage = Math.round((unlockedCount / totalCount) * 100);

  const isAchievementUnlocked = (achievementId: string) => {
    return unlockedAchievements.some(a => a.id === achievementId);
  };

  const getAchievementProgress = (achievement: Achievement) => {
    // Calculate progress based on requirement type
    switch (achievement.requirement.type) {
      case 'streak':
        return Math.min(100, (progress.streak / achievement.requirement.value) * 100);
      case 'lessons_completed':
        return Math.min(100, (progress.totalLessonsCompleted / achievement.requirement.value) * 100);
      case 'level':
        return Math.min(100, (progress.level / achievement.requirement.value) * 100);
      default:
        return 0;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-4 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/student')}
            icon={<ArrowLeft size={20} />}
          >
            {language === 'en' ? 'Back' : 'Quay lại'}
          </Button>

          <div className="text-center">
            <h1 className="font-bold text-lg text-slate-800">
              {language === 'en' ? 'Achievements' : 'Thành tựu'}
            </h1>
            <p className="text-xs text-slate-600">
              {unlockedCount} / {totalCount} ({completionPercentage}%)
            </p>
          </div>

          <div className="w-20"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Overview */}
        <Card className="mb-8 p-6 bg-gradient-to-r from-yellow-100 to-orange-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                {language === 'en' ? 'Your Progress' : 'Tiến độ của bạn'}
              </h2>
              <p className="text-slate-600">
                {language === 'en' 
                  ? `${unlockedCount} achievements unlocked!` 
                  : `Đã mở khóa ${unlockedCount} thành tựu!`}
              </p>
            </div>
            <div className="text-6xl">🏆</div>
          </div>
          
          {/* Progress Bar */}
          <div className="relative h-6 bg-white rounded-full overflow-hidden">
            <div 
              className="absolute h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-slate-700">
                {completionPercentage}%
              </span>
            </div>
          </div>
        </Card>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon size={18} />
                <span>{cat.label[language]}</span>
              </button>
            );
          })}
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAchievements.map((achievement) => {
            const unlocked = isAchievementUnlocked(achievement.id);
            const progressPercent = getAchievementProgress(achievement);

            return (
              <Card
                key={achievement.id}
                className={`p-6 transition-all ${
                  unlocked 
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300 shadow-lg' 
                    : 'bg-white opacity-75'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`text-5xl ${!unlocked ? 'grayscale' : ''}`}>
                    {unlocked ? achievement.icon : '🔒'}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-slate-800 mb-1">
                      {achievement.title[language]}
                    </h3>
                    <p className="text-sm text-slate-600 mb-3">
                      {achievement.description[language]}
                    </p>

                    {/* Rewards */}
                    <div className="flex gap-3 text-xs font-semibold mb-3">
                      <div className="flex items-center gap-1 text-yellow-600">
                        <Star size={14} fill="currentColor" />
                        <span>+{achievement.reward.xp} XP</span>
                      </div>
                      <div className="flex items-center gap-1 text-orange-600">
                        <span>💰</span>
                        <span>+{achievement.reward.coins}</span>
                      </div>
                    </div>

                    {/* Progress Bar (for locked achievements) */}
                    {!unlocked && progressPercent > 0 && (
                      <div className="space-y-1">
                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all duration-500"
                            style={{ width: `${progressPercent}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-slate-500">
                          {Math.round(progressPercent)}% {language === 'en' ? 'complete' : 'hoàn thành'}
                        </p>
                      </div>
                    )}

                    {/* Unlocked Badge */}
                    {unlocked && (
                      <div className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                        <Trophy size={12} />
                        <span>{language === 'en' ? 'Unlocked!' : 'Đã mở khóa!'}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredAchievements.length === 0 && (
          <Card className="p-12 text-center">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              {language === 'en' ? 'No achievements in this category' : 'Không có thành tựu trong danh mục này'}
            </h3>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Achievements;

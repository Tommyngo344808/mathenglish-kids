import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '../../stores/useUIStore';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { 
  TrendingUp, Clock, Target, Award, BookOpen, 
  Calendar, BarChart3, PieChart, Activity, Star 
} from 'lucide-react';

const ParentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const language = useUIStore((state) => state.language);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'all'>('week');

  // Mock data - in real app, fetch from API
  const childProgress = {
    name: 'Minh An',
    avatar: '👧',
    level: 5,
    totalXP: 1250,
    streak: 7,
    lessonsCompleted: 24,
    averageAccuracy: 87,
    totalTimeSpent: 180, // minutes
    strongTopics: ['Counting', 'Addition', 'Shapes'],
    weakTopics: ['Subtraction', 'Comparison'],
    recentAchievements: [
      { id: '1', title: 'Week Warrior', icon: '🔥', date: '2024-12-08' },
      { id: '2', title: 'Perfect Ten', icon: '💯', date: '2024-12-05' },
    ],
    weeklyActivity: [
      { day: 'Mon', lessons: 3, minutes: 25 },
      { day: 'Tue', lessons: 4, minutes: 32 },
      { day: 'Wed', lessons: 2, minutes: 18 },
      { day: 'Thu', lessons: 5, minutes: 40 },
      { day: 'Fri', lessons: 3, minutes: 28 },
      { day: 'Sat', lessons: 4, minutes: 35 },
      { day: 'Sun', lessons: 3, minutes: 22 },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              {language === 'en' ? 'Parent Dashboard' : 'Bảng điều khiển phụ huynh'}
            </h1>
            <p className="text-slate-600">
              {language === 'en' ? "Track your child's learning progress" : 'Theo dõi tiến độ học tập của con'}
            </p>
          </div>
          
          {/* Period Selector */}
          <div className="flex gap-2">
            {(['week', 'month', 'all'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                  selectedPeriod === period
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {period === 'week' ? (language === 'en' ? 'Week' : 'Tuần') : 
                 period === 'month' ? (language === 'en' ? 'Month' : 'Tháng') : 
                 (language === 'en' ? 'All Time' : 'Tất cả')}
              </button>
            ))}
          </div>
        </div>

        {/* Child Profile Card */}
        <Card className="p-6 bg-gradient-to-r from-purple-100 to-pink-100">
          <div className="flex items-center gap-6">
            <div className="text-6xl">{childProgress.avatar}</div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">{childProgress.name}</h2>
              <div className="flex gap-4 flex-wrap">
                <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full">
                  <Star size={16} className="text-yellow-500" fill="currentColor" />
                  <span className="font-bold text-slate-700">{language === 'en' ? 'Level' : 'Cấp'} {childProgress.level}</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full">
                  <TrendingUp size={16} className="text-green-500" />
                  <span className="font-bold text-slate-700">{childProgress.totalXP} XP</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full">
                  <Activity size={16} className="text-orange-500" />
                  <span className="font-bold text-slate-700">{childProgress.streak} {language === 'en' ? 'day streak' : 'ngày liên tiếp'}</span>
                </div>
              </div>
            </div>
            <Button variant="secondary" onClick={() => navigate('/student')}>
              {language === 'en' ? 'View as Student' : 'Xem như học sinh'}
            </Button>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4">
          <StatCard
            icon={<BookOpen className="text-blue-600" />}
            label={language === 'en' ? 'Lessons Completed' : 'Bài học hoàn thành'}
            value={childProgress.lessonsCompleted}
            bgColor="bg-blue-50"
          />
          <StatCard
            icon={<Target className="text-green-600" />}
            label={language === 'en' ? 'Average Accuracy' : 'Độ chính xác TB'}
            value={`${childProgress.averageAccuracy}%`}
            bgColor="bg-green-50"
          />
          <StatCard
            icon={<Clock className="text-purple-600" />}
            label={language === 'en' ? 'Time Spent' : 'Thời gian học'}
            value={`${childProgress.totalTimeSpent}m`}
            bgColor="bg-purple-50"
          />
          <StatCard
            icon={<Award className="text-yellow-600" />}
            label={language === 'en' ? 'Achievements' : 'Thành tựu'}
            value={childProgress.recentAchievements.length}
            bgColor="bg-yellow-50"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Weekly Activity Chart */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <BarChart3 size={24} className="text-primary" />
                {language === 'en' ? 'Weekly Activity' : 'Hoạt động tuần'}
              </h3>
            </div>
            
            <div className="space-y-3">
              {childProgress.weeklyActivity.map((day, index) => {
                const maxLessons = Math.max(...childProgress.weeklyActivity.map(d => d.lessons));
                const widthPercent = (day.lessons / maxLessons) * 100;
                
                return (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-600">{day.day}</span>
                      <span className="text-slate-500">{day.lessons} {language === 'en' ? 'lessons' : 'bài'}</span>
                    </div>
                    <div className="h-8 bg-slate-100 rounded-lg overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-lg flex items-center px-2 transition-all duration-500"
                        style={{ width: `${widthPercent}%` }}
                      >
                        {day.lessons > 0 && (
                          <span className="text-xs font-bold text-white">{day.minutes}m</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Strengths & Weaknesses */}
          <Card className="p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <PieChart size={24} className="text-primary" />
              {language === 'en' ? 'Performance Analysis' : 'Phân tích hiệu suất'}
            </h3>
            
            <div className="space-y-6">
              {/* Strong Topics */}
              <div>
                <h4 className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <TrendingUp size={18} />
                  {language === 'en' ? 'Strong Topics' : 'Chủ đề mạnh'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {childProgress.strongTopics.map((topic, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold"
                    >
                      ✓ {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Weak Topics */}
              <div>
                <h4 className="font-bold text-orange-700 mb-3 flex items-center gap-2">
                  <Target size={18} />
                  {language === 'en' ? 'Needs Practice' : 'Cần luyện tập'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {childProgress.weakTopics.map((topic, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold"
                    >
                      ⚠ {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Recommendation */}
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                <h4 className="font-bold text-blue-800 mb-2">
                  💡 {language === 'en' ? 'Recommendation' : 'Đề xuất'}
                </h4>
                <p className="text-sm text-blue-700">
                  {language === 'en' 
                    ? 'Focus on subtraction exercises. Consider reviewing Module 4: Subtraction Ocean.'
                    : 'Tập trung vào bài tập phép trừ. Nên ôn lại Chương 4: Đại Dương Phép Trừ.'}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Achievements */}
        <Card className="p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Award size={24} className="text-primary" />
            {language === 'en' ? 'Recent Achievements' : 'Thành tựu gần đây'}
          </h3>
          
          <div className="grid md:grid-cols-3 gap-4">
            {childProgress.recentAchievements.map((achievement) => (
              <div 
                key={achievement.id}
                className="flex items-center gap-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border-2 border-yellow-200"
              >
                <div className="text-4xl">{achievement.icon}</div>
                <div>
                  <h4 className="font-bold text-slate-800">{achievement.title}</h4>
                  <p className="text-xs text-slate-600">{achievement.date}</p>
                </div>
              </div>
            ))}
            
            <div className="flex items-center justify-center p-4 border-2 border-dashed border-slate-300 rounded-xl text-slate-400">
              <span className="text-sm font-semibold">
                {language === 'en' ? 'More achievements coming...' : 'Thêm thành tựu sắp tới...'}
              </span>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Button variant="secondary" size="lg">
            {language === 'en' ? 'Download Report' : 'Tải báo cáo'}
          </Button>
          <Button variant="fun" size="lg">
            {language === 'en' ? 'Set Learning Goals' : 'Đặt mục tiêu học tập'}
          </Button>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string | number;
  bgColor: string;
}> = ({ icon, label, value, bgColor }) => (
  <Card className={`p-6 ${bgColor}`}>
    <div className="flex items-center gap-3 mb-3">
      <div className="p-2 bg-white rounded-lg shadow-sm">
        {icon}
      </div>
    </div>
    <div className="text-3xl font-bold text-slate-800 mb-1">{value}</div>
    <div className="text-sm font-semibold text-slate-600">{label}</div>
  </Card>
);

export default ParentDashboard;

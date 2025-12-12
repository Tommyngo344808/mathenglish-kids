import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgressStore } from '../../stores/useProgressStore';
import { useUIStore } from '../../stores/useUIStore';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { ArrowLeft, Trophy, Medal, Crown, Star, TrendingUp } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  xp: number;
  level: number;
  streak: number;
  isCurrentUser?: boolean;
}

const Leaderboard: React.FC = () => {
  const navigate = useNavigate();
  const { progress } = useProgressStore();
  const language = useUIStore((state) => state.language);
  const [selectedTab, setSelectedTab] = useState<'class' | 'school' | 'global'>('class');

  // Mock leaderboard data
  const leaderboardData: LeaderboardEntry[] = [
    { rank: 1, userId: '1', name: 'Minh An', avatar: '👧', xp: 2500, level: 8, streak: 15 },
    { rank: 2, userId: '2', name: 'Bảo Nam', avatar: '👦', xp: 2300, level: 7, streak: 12 },
    { rank: 3, userId: '3', name: 'Thu Hà', avatar: '👧', xp: 2100, level: 7, streak: 10 },
    { rank: 4, userId: '4', name: 'Hoàng Long', avatar: '🧒', xp: 1900, level: 6, streak: 8 },
    { rank: 5, userId: 'current', name: 'You', avatar: '😊', xp: progress?.totalXP || 1250, level: progress?.level || 5, streak: progress?.streak || 7, isCurrentUser: true },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown size={32} className="text-yellow-500" fill="currentColor" />;
      case 2:
        return <Medal size={32} className="text-slate-400" />;
      case 3:
        return <Medal size={32} className="text-orange-600" />;
      default:
        return <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">{rank}</div>;
    }
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-400 to-orange-500';
    if (rank === 2) return 'bg-gradient-to-r from-slate-300 to-slate-400';
    if (rank === 3) return 'bg-gradient-to-r from-orange-400 to-orange-600';
    return 'bg-white';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/student')}
            icon={<ArrowLeft size={20} />}
          >
            {language === 'en' ? 'Back' : 'Quay lại'}
          </Button>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
            <Trophy className="text-yellow-500" />
            {language === 'en' ? 'Leaderboard' : 'Bảng xếp hạng'}
          </h1>
          <div className="w-20"></div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 justify-center">
          {(['class', 'school', 'global'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                selectedTab === tab
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab === 'class' ? (language === 'en' ? 'Class' : 'Lớp') :
               tab === 'school' ? (language === 'en' ? 'School' : 'Trường') :
               (language === 'en' ? 'Global' : 'Toàn cầu')}
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-4 mb-8 items-end">
          {/* 2nd Place */}
          <Card className="p-6 text-center bg-gradient-to-br from-slate-100 to-slate-200 transform translate-y-4">
            <div className="text-5xl mb-3">{leaderboardData[1].avatar}</div>
            <Medal size={32} className="text-slate-400 mx-auto mb-2" />
            <h3 className="font-bold text-lg text-slate-800">{leaderboardData[1].name}</h3>
            <p className="text-sm text-slate-600">{leaderboardData[1].xp} XP</p>
          </Card>

          {/* 1st Place */}
          <Card className="p-6 text-center bg-gradient-to-br from-yellow-100 to-orange-100 border-4 border-yellow-400 shadow-2xl">
            <div className="text-6xl mb-3">{leaderboardData[0].avatar}</div>
            <Crown size={40} className="text-yellow-500 mx-auto mb-2" fill="currentColor" />
            <h3 className="font-bold text-xl text-slate-800">{leaderboardData[0].name}</h3>
            <p className="text-sm text-slate-600 font-bold">{leaderboardData[0].xp} XP</p>
            <div className="mt-2 inline-flex items-center gap-1 bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold">
              <Star size={12} fill="currentColor" />
              <span>{language === 'en' ? 'Champion' : 'Vô địch'}</span>
            </div>
          </Card>

          {/* 3rd Place */}
          <Card className="p-6 text-center bg-gradient-to-br from-orange-100 to-orange-200 transform translate-y-4">
            <div className="text-5xl mb-3">{leaderboardData[2].avatar}</div>
            <Medal size={32} className="text-orange-600 mx-auto mb-2" />
            <h3 className="font-bold text-lg text-slate-800">{leaderboardData[2].name}</h3>
            <p className="text-sm text-slate-600">{leaderboardData[2].xp} XP</p>
          </Card>
        </div>

        {/* Full Leaderboard */}
        <div className="space-y-3">
          {leaderboardData.map((entry) => (
            <Card
              key={entry.userId}
              className={`p-4 transition-all ${
                entry.isCurrentUser 
                  ? 'border-2 border-primary bg-primary/5 shadow-lg' 
                  : 'hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Rank */}
                <div className="w-12 flex justify-center">
                  {getRankIcon(entry.rank)}
                </div>

                {/* Avatar */}
                <div className="text-4xl">{entry.avatar}</div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                    {entry.name}
                    {entry.isCurrentUser && (
                      <span className="text-xs bg-primary text-white px-2 py-1 rounded-full">
                        {language === 'en' ? 'You' : 'Bạn'}
                      </span>
                    )}
                  </h3>
                  <div className="flex gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <Star size={14} className="text-yellow-500" fill="currentColor" />
                      {entry.xp} XP
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp size={14} className="text-green-500" />
                      {language === 'en' ? 'Level' : 'Cấp'} {entry.level}
                    </span>
                    <span className="flex items-center gap-1">
                      🔥 {entry.streak} {language === 'en' ? 'days' : 'ngày'}
                    </span>
                  </div>
                </div>

                {/* Rank Badge */}
                {entry.rank <= 3 && (
                  <div className={`px-4 py-2 rounded-xl ${getRankBadge(entry.rank)} text-white font-bold shadow-lg`}>
                    #{entry.rank}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Motivational Message */}
        <Card className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 text-center">
          <div className="text-4xl mb-3">💪</div>
          <h3 className="font-bold text-lg text-slate-800 mb-2">
            {language === 'en' ? 'Keep Learning!' : 'Tiếp tục học tập!'}
          </h3>
          <p className="text-slate-600">
            {language === 'en' 
              ? 'Complete more lessons to climb the leaderboard!' 
              : 'Hoàn thành thêm bài học để leo lên bảng xếp hạng!'}
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Leaderboard;

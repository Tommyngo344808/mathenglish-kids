import React, { useEffect } from 'react';
import { Star, Flame, Target, Play, Gamepad2, BookOpen, Trophy, User, Sparkles } from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { useProgressStore } from '../../stores/useProgressStore';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { useNavigate } from 'react-router-dom';

const StudentDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const { progress, initializeProgress, updateStreak, dailyChallenges, updateDailyChallenges } = useProgressStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && !progress) {
      initializeProgress(user.id);
    }
  }, [user, progress, initializeProgress]);

  useEffect(() => {
    if (progress) {
      updateStreak();
      updateDailyChallenges();
    }
  }, []); // Only run once on mount

  if (!progress) return null;

  return (
    <div className="space-y-8 pb-10 relative">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 text-6xl animate-float opacity-20">⭐</div>
        <div className="absolute top-40 left-10 text-5xl animate-[float_4s_ease-in-out_infinite] opacity-20">✨</div>
        <div className="absolute bottom-20 right-20 text-7xl animate-[float_5s_ease-in-out_infinite] opacity-20">🎈</div>
        <div className="absolute bottom-40 left-20 text-6xl animate-[float_3s_ease-in-out_infinite] opacity-20">🌟</div>
      </div>

      {/* Welcome Header - 3D Card */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-br from-white via-blue-50 to-purple-50 p-8 rounded-3xl shadow-2xl border-4 border-white/50 relative overflow-hidden"
           style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(255,255,255,0.5)' }}>
        {/* Decorative circles */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-blue-300 to-purple-400 rounded-full opacity-20 blur-3xl"></div>

        <div className="flex items-center gap-4 relative z-10">
          <div className="w-20 h-20 bg-gradient-to-br from-fun-yellow via-orange-400 to-red-400 rounded-full flex items-center justify-center text-4xl shadow-2xl border-4 border-white animate-bounce"
               style={{ boxShadow: '0 10px 25px rgba(251, 191, 36, 0.5)' }}>
            👋
          </div>
          <div>
            <h1 className="font-comic font-bold text-4xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Xin chào, {user?.name || 'Bạn nhỏ'}!
            </h1>
            <p className="text-slate-600 font-bold text-lg">Hôm nay chúng ta cùng học toán nhé! 🚀</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 relative z-10">
          <div className="flex flex-col items-center justify-center px-6 py-3 bg-gradient-to-br from-orange-400 to-red-500 text-white rounded-2xl border-3 border-white shadow-2xl min-w-[110px] transform hover:scale-110 transition-transform"
               style={{ boxShadow: '0 8px 0 #C2410C, 0 12px 20px rgba(0,0,0,0.3)' }}>
            <Flame fill="currentColor" size={28} className="mb-1 animate-pulse" />
            <span className="font-bold text-lg">{progress.streak} Ngày</span>
            <span className="text-xs font-bold opacity-90">Chuỗi 🔥</span>
          </div>
          <div className="flex flex-col items-center justify-center px-6 py-3 bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-2xl border-3 border-white shadow-2xl min-w-[110px] transform hover:scale-110 transition-transform"
               style={{ boxShadow: '0 8px 0 #D97706, 0 12px 20px rgba(0,0,0,0.3)' }}>
            <Star fill="currentColor" size={28} className="mb-1" />
            <span className="font-bold text-lg">{progress.totalXP} XP</span>
            <span className="text-xs font-bold opacity-90">Cấp {progress.level} ⭐</span>
          </div>
          <button
            onClick={() => navigate('/student/avatar')}
            className="flex flex-col items-center justify-center px-6 py-3 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl border-3 border-white shadow-2xl min-w-[110px] transform hover:scale-110 transition-all active:scale-95"
            style={{ boxShadow: '0 8px 0 #9333EA, 0 12px 20px rgba(0,0,0,0.3)' }}
          >
            <Sparkles size={28} className="mb-1 animate-pulse" />
            <span className="font-bold text-lg">{progress.coins} 💰</span>
            <span className="text-xs font-bold opacity-90">Xu vàng</span>
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main Learning Card (Hero) - 3D Enhanced */}
        <div className="md:col-span-2 relative group cursor-pointer" onClick={() => navigate('/student/lesson/g1-m1-l3')}>
          {/* 3D Shadow Layer */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl transform translate-y-4 group-hover:translate-y-6 transition-all duration-300 opacity-80"></div>
          
          {/* Main Card */}
          <Card className="bg-gradient-to-br from-[#4F46E5] via-[#6366F1] to-[#7C3AED] text-white border-4 border-white/20 relative overflow-hidden h-full flex flex-col justify-between p-8 min-h-[320px] transform group-hover:-translate-y-2 transition-all duration-300 shadow-2xl">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full" style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '30px 30px'
              }}></div>
            </div>

            {/* Glowing orbs */}
            <div className="absolute top-10 right-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute bottom-10 left-10 w-40 h-40 bg-pink-400 rounded-full blur-3xl opacity-20 animate-[pulse_3s_ease-in-out_infinite]"></div>
            
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/30 rounded-full text-sm font-bold mb-4 backdrop-blur-md border-2 border-white/40 shadow-lg">
                <Play size={16} fill="currentColor" /> ▶️ Tiếp tục học
              </span>
              <h2 className="font-comic font-bold text-5xl mb-4 leading-tight drop-shadow-2xl">
                Đếm số đến 20
              </h2>
              <p className="text-white/90 text-xl font-bold mb-8 bg-white/20 inline-block px-4 py-2 rounded-xl backdrop-blur-sm border border-white/30">
                🌲 Chương 1: Khu Rừng Số Đếm • Bài 3
              </p>
              
              <Button 
                variant="fun" 
                size="xl" 
                icon={<Play fill="currentColor" />}
                className="shadow-2xl border-4 border-yellow-500 transform hover:scale-110 transition-transform"
                style={{ boxShadow: '0 10px 30px rgba(251, 191, 36, 0.5)' }}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/student/lesson/g1-m1-l3');
                }}
              >
                🚀 Vào học ngay
              </Button>
            </div>
            
            {/* 3D Illustrations - Enhanced */}
            <div className="absolute right-4 bottom-4 w-48 h-48 opacity-90 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
               <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Abacus.png" alt="Abacus" className="w-full h-full object-contain drop-shadow-2xl" />
            </div>
            <div className="absolute right-40 top-8 w-28 h-28 opacity-60 animate-[float_3s_ease-in-out_infinite]">
               <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Symbols/Plus.png" alt="Plus" className="w-full h-full object-contain drop-shadow-lg" />
            </div>
            <div className="absolute left-4 top-20 text-6xl opacity-40 animate-[sway_4s_ease-in-out_infinite]">
              🌟
            </div>
          </Card>
        </div>

        {/* Daily Mission */}
        <div className="md:col-span-1">
          <div className="h-full bg-white rounded-3xl border-b-6 border-2 border-emerald-100 border-b-emerald-600 p-6 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl shadow-inner">
                <Target size={28} />
              </div>
              <h3 className="font-comic font-bold text-2xl text-slate-800">Nhiệm vụ</h3>
            </div>
            
            <div className="space-y-4 flex-1">
              {dailyChallenges.slice(0, 2).map((challenge) => {
                const task = challenge.tasks[0];
                const progressPercent = (task.current / task.target) * 100;
                
                return (
                  <div key={challenge.id} className={`p-4 bg-slate-50 rounded-2xl border-2 border-slate-100 hover:border-emerald-200 transition-colors cursor-pointer group ${task.completed ? 'opacity-70' : ''}`}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-slate-700 group-hover:text-emerald-700 text-sm">
                        {challenge.title.vi}
                      </span>
                      <span className="text-xs font-bold bg-white border border-slate-200 text-slate-600 px-2 py-1 rounded-lg">
                        {task.current}/{task.target}
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                      <div 
                        className="bg-fun-green h-full rounded-full relative overflow-hidden transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      >
                        <div className="absolute inset-0 bg-white/30 animate-[shimmer_2s_infinite]"></div>
                      </div>
                    </div>
                    {task.completed && (
                      <div className="mt-2 text-xs text-green-600 font-bold flex items-center gap-1">
                        <Trophy size={12} /> Hoàn thành! +{challenge.reward.xp} XP
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-center">
               <p className="text-sm text-slate-400 font-bold">Làm mới sau 12 giờ</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access Grid - "Menu Chính" */}
      <div>
        <h3 className="font-comic font-bold text-2xl text-slate-800 mb-6 px-2 flex items-center gap-2">
          <span className="w-2 h-8 bg-fun-pink rounded-full"></span>
          Khám phá
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <MenuCard 
            title="Trò chơi" 
            subtitle="Vừa chơi vừa học"
            icon={<Gamepad2 size={32} className="text-white" />} 
            bg="bg-fun-pink"
            delay="0"
          />
          <MenuCard 
            title="Từ điển" 
            subtitle="Tra từ vựng"
            icon={<BookOpen size={32} className="text-white" />} 
            bg="bg-fun-blue"
            delay="100"
            onClick={() => navigate('/student/vocabulary')}
          />
          <MenuCard 
            title="Bảng xếp hạng" 
            subtitle="Xem ai giỏi nhất"
            icon={<Trophy size={32} className="text-white" />} 
            bg="bg-fun-yellow"
            delay="200"
            onClick={() => navigate('/student/leaderboard')}
          />
          <MenuCard 
            title="Hồ sơ của bé" 
            subtitle="Thành tích"
            icon={<User size={32} className="text-white" />} 
            bg="bg-fun-purple"
            delay="300"
            onClick={() => navigate('/student/profile')}
          />
        </div>
      </div>
    </div>
  );
};

const MenuCard: React.FC<{ title: string; subtitle: string; icon: React.ReactNode; bg: string; delay: string; onClick?: () => void }> = ({ 
  title, subtitle, icon, bg, delay, onClick 
}) => (
  <button 
    onClick={onClick}
    className={`
      relative overflow-hidden p-6 rounded-3xl text-left transition-all duration-300
      hover:-translate-y-2 hover:shadow-xl group
      bg-white border-2 border-slate-100 shadow-sm
    `}
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center mb-4 shadow-md transform group-hover:scale-110 transition-transform duration-300`}>
      {icon}
    </div>
    <h4 className="font-bold text-xl text-slate-800 mb-1 group-hover:text-primary transition-colors">{title}</h4>
    <p className="text-sm text-slate-500 font-medium">{subtitle}</p>
    
    {/* Decorative background blob */}
    <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full opacity-10 ${bg} blur-2xl group-hover:opacity-20 transition-opacity`}></div>
  </button>
);

export default StudentDashboard;
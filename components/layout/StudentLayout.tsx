import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Trophy, 
  Library, 
  UserCircle, 
  LogOut,
  Volume2,
  VolumeX,
  Gamepad2
} from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { useUIStore } from '../../stores/useUIStore';

const StudentLayout: React.FC = () => {
  const { user, logout } = useAuthStore();
  const { soundEnabled, toggleSound } = useUIStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Translated Nav Items with specific colors
  const navItems = [
    { path: '/student', label: 'Trang chủ', icon: LayoutDashboard, exact: true, color: 'text-blue-500' },
    { path: '/student/learn', label: 'Học bài', icon: Gamepad2, color: 'text-green-500' },
    { path: '/student/vocabulary', label: 'Từ điển', icon: Library, color: 'text-purple-500' },
    { path: '/student/achievements', label: 'Huy hiệu', icon: Trophy, color: 'text-yellow-500' },
    { path: '/student/profile', label: 'Hồ sơ', icon: UserCircle, color: 'text-pink-500' },
  ];

  return (
    <div className="min-h-screen flex bg-[#F0F9FF]">
      {/* Sidebar - Compact & Optimized */}
      <aside className="fixed left-0 top-0 h-full w-16 lg:w-52 bg-white/95 backdrop-blur z-20 flex flex-col transition-all duration-300 border-r border-slate-100 shadow-lg lg:shadow-none">
        <div className="p-3 flex items-center justify-center lg:justify-start gap-2 h-16">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-base shadow-md transform hover:scale-110 transition-transform">
            ME
          </div>
          <div className="hidden lg:block">
             <span className="block font-comic font-bold text-base text-slate-800">MathKids</span>
             <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Học toán tiếng anh</span>
          </div>
        </div>

        <nav className="flex-1 px-2 space-y-1.5 overflow-y-auto py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              className={({ isActive }) => `
                flex items-center gap-2 px-2 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden
                ${isActive 
                  ? 'bg-slate-50 text-slate-900 font-bold shadow-sm ring-1 ring-primary/10' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
              `}
            >
              <div className={`
                 relative z-10 transition-transform group-hover:scale-110 duration-200
                 ${item.color}
              `}>
                 <item.icon size={20} strokeWidth={2.5} />
              </div>
              <span className="hidden lg:block font-bold text-sm relative z-10">{item.label}</span>
              
              {/* Active Indicator Bar */}
              <NavLink to={item.path} end={item.exact} className={({ isActive }) => isActive ? "absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" : "hidden"} />
            </NavLink>
          ))}
        </nav>

        <div className="p-3 space-y-2">
          {/* User Card */}
          <div className="hidden lg:flex items-center gap-2 p-2 bg-white border border-slate-100 rounded-xl shadow-sm">
            <div className="w-8 h-8 rounded-full bg-fun-yellow border border-white shadow flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.charAt(0) || 'S'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-xs text-slate-800 truncate">{user?.name}</p>
              <p className="text-[9px] font-bold text-primary">Lớp 1 • Level 2</p>
            </div>
          </div>

          <div className="flex gap-1">
            <button
              onClick={toggleSound}
              className="flex-1 flex items-center justify-center p-2 rounded-xl text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-colors border border-transparent hover:border-blue-100"
              title="Âm thanh"
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            <button
              onClick={handleLogout}
              className="flex-1 flex items-center justify-center p-2 rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors border border-transparent hover:border-red-100"
              title="Đăng xuất"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-16 lg:ml-52 p-3 lg:p-6 overflow-x-hidden">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default StudentLayout;
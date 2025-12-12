import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator } from 'lucide-react';
import Button from './Button';

const Header: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] w-full bg-white/90 backdrop-blur-md border-b-2 border-slate-100 shadow-sm">
      <div className="container mx-auto px-4 h-18 flex items-center justify-between py-3">
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => navigate('/')}
        >
          <div className="bg-primary text-white p-2.5 rounded-2xl shadow-md transform group-hover:rotate-12 transition-transform">
            <Calculator size={28} strokeWidth={2.5} />
          </div>
          <span className="font-comic font-bold text-2xl text-slate-800 tracking-tight">
            Math<span className="text-primary">English</span> <span className="text-fun-pink">Kids</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-slate-600 hover:text-primary font-bold text-lg transition-colors">Giáo trình</a>
          <a href="#" className="text-slate-600 hover:text-primary font-bold text-lg transition-colors">Phụ huynh</a>
          <a href="#" className="text-slate-600 hover:text-primary font-bold text-lg transition-colors">Giáo viên</a>
        </nav>

        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            className="hidden sm:inline-flex font-bold text-slate-600"
            onClick={() => navigate('/role-select')}
          >
            Đăng nhập
          </Button>
          <Button 
            variant="fun" 
            size="md"
            onClick={() => navigate('/role-select')}
            className="shadow-orange-200"
          >
            Học ngay!
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
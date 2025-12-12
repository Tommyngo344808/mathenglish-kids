import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, School, GraduationCap, ChevronRight } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const RoleSelection: React.FC = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role: string) => {
    // In a real app we might pass the role as state, but here we just go to login
    // The Login page handles switching tabs
    navigate('/login');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="font-comic font-bold text-4xl text-slate-900 mb-4">Who is learning today?</h1>
          <p className="text-slate-600 text-lg">Select your profile type to continue</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div onClick={() => handleRoleSelect('student')}>
            <RoleCard 
              title="Student"
              subtitle="Grades 1-5"
              icon={<User size={40} />}
              color="bg-fun-blue"
              description="Play games, solve puzzles, and earn badges!"
            />
          </div>
          <div onClick={() => handleRoleSelect('parent')}>
            <RoleCard 
              title="Parent"
              subtitle="Dashboard"
              icon={<GraduationCap size={40} />}
              color="bg-fun-green"
              description="Track progress, manage accounts, and view reports."
            />
          </div>
          <div onClick={() => handleRoleSelect('teacher')}>
            <RoleCard 
              title="Teacher"
              subtitle="Classroom"
              icon={<School size={40} />}
              color="bg-fun-pink"
              description="Manage classes, assign homework, and track students."
            />
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-500 mb-4">Already have an account?</p>
          <Button variant="ghost" onClick={() => navigate('/login')}>Log in with Email</Button>
        </div>
      </div>
    </div>
  );
};

const RoleCard: React.FC<{
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  description: string;
}> = ({ title, subtitle, icon, color, description }) => (
  <Card hoverable className="text-center group relative overflow-hidden h-full">
    <div className={`
      w-20 h-20 mx-auto rounded-full flex items-center justify-center text-white mb-6
      shadow-lg transform group-hover:scale-110 transition-transform duration-300
      ${color}
    `}>
      {icon}
    </div>
    <h3 className="font-bold text-2xl text-slate-900 mb-1">{title}</h3>
    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wide mb-4">
      {subtitle}
    </span>
    <p className="text-slate-500 mb-8 px-4">
      {description}
    </p>
    <div className="absolute bottom-0 left-0 right-0 p-4 bg-slate-50 border-t border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <div className="flex items-center justify-center text-primary font-bold">
        Select <ChevronRight size={20} className="ml-1" />
      </div>
    </div>
  </Card>
);

export default RoleSelection;
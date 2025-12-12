import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { UserRole } from '../../types';
import { useAuthStore } from '../../stores/useAuthStore';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { ArrowLeft, User, Lock } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, authenticateStudent } = useAuthStore();
  const [activeRole, setActiveRole] = useState<UserRole>(UserRole.STUDENT);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API delay
    setTimeout(() => {
      let mockUser;
      
      if (activeRole === UserRole.STUDENT) {
        // Check registered students
        const authenticatedUser = authenticateStudent(credentials.username, credentials.password);
        
        if (authenticatedUser) {
          mockUser = authenticatedUser;
        } else {
          setError('Invalid username or PIN. Please try again.');
          setIsLoading(false);
          return;
        }
      } else {
        // Mock login for Parent/Teacher
        mockUser = {
          id: '1',
          name: activeRole === UserRole.PARENT ? 'Parent User' : 'Teacher User',
          role: activeRole,
          email: 'user@example.com',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
        };
      }
      
      login(mockUser, 'mock-jwt-token');
      
      // Navigate to correct dashboard based on role
      let targetPath = '/student';
      if (activeRole === UserRole.PARENT) targetPath = '/parent';
      if (activeRole === UserRole.TEACHER) targetPath = '/teacher';
      
      const origin = location.state?.from?.pathname || targetPath;
      navigate(origin);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button 
          variant="ghost" 
          className="mb-6"
          onClick={() => navigate('/role-select')}
          icon={<ArrowLeft size={20} />}
        >
          Back to Role Selection
        </Button>

        <Card className="w-full border-t-4 border-t-primary">
          <div className="text-center mb-8">
            <h1 className="font-comic font-bold text-3xl text-slate-900">Welcome Back!</h1>
            <p className="text-slate-500 mt-2">Sign in to continue learning</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
              {error}
            </div>
          )}

          <div className="flex p-1 bg-slate-100 rounded-xl mb-8">
            <button
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                activeRole === UserRole.STUDENT 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
              onClick={() => setActiveRole(UserRole.STUDENT)}
            >
              Student
            </button>
            <button
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                activeRole === UserRole.PARENT 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
              onClick={() => setActiveRole(UserRole.PARENT)}
            >
              Parent
            </button>
            <button
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                activeRole === UserRole.TEACHER 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
              onClick={() => setActiveRole(UserRole.TEACHER)}
            >
              Teacher
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {activeRole === UserRole.STUDENT ? 'Username' : 'Email Address'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User size={20} />
                </div>
                <input
                  type={activeRole === UserRole.STUDENT ? 'text' : 'email'}
                  name="username"
                  value={credentials.username}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                  placeholder={activeRole === UserRole.STUDENT ? 'Enter your username' : 'name@example.com'}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {activeRole === UserRole.STUDENT ? 'Secret PIN' : 'Password'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                  placeholder={activeRole === UserRole.STUDENT ? '••••' : '••••••••'}
                  required
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full mt-6" 
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          {activeRole === UserRole.STUDENT && (
            <div className="mt-6 space-y-3 text-center">
              <p className="text-sm text-slate-500">
                Don't have an account?{' '}
                <button 
                  onClick={() => navigate('/register')}
                  className="text-primary font-bold hover:underline"
                >
                  Sign Up
                </button>
              </p>
              <p className="text-sm text-slate-500">
                Forgot your PIN? <a href="#" className="text-primary font-bold hover:underline">Ask your parent</a>
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Login;
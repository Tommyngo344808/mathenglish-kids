import { create } from 'zustand';
import { User, UserRole } from '../types';

interface RegisteredUser {
  id: string;
  name: string;
  username: string;
  pin: string;
  grade: number;
  parentEmail?: string;
  role: UserRole;
  avatar: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  register: (userData: Omit<RegisteredUser, 'id' | 'createdAt' | 'avatar'>) => RegisteredUser;
  authenticateStudent: (username: string, pin: string) => User | null;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  
  login: (user, token) => set({ user, token, isAuthenticated: true }),
  
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
  
  register: (userData) => {
    const existingUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
    
    const newUser: RegisteredUser = {
      ...userData,
      id: `student-${Date.now()}`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username}`,
      createdAt: new Date().toISOString(),
    };
    
    existingUsers.push(newUser);
    localStorage.setItem('registered_users', JSON.stringify(existingUsers));
    
    return newUser;
  },
  
  authenticateStudent: (username: string, pin: string): User | null => {
    const existingUsers: RegisteredUser[] = JSON.parse(localStorage.getItem('registered_users') || '[]');
    const user = existingUsers.find(u => u.username === username && u.pin === pin);
    
    if (user) {
      return {
        id: user.id,
        name: user.name,
        role: user.role,
        email: user.parentEmail,
        avatar: user.avatar,
      };
    }
    
    return null;
  },
}));
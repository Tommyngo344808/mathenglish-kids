import { create } from 'zustand';

interface UIState {
  theme: 'light' | 'dark';
  language: 'en' | 'vi';
  soundEnabled: boolean;
  toggleSound: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setLanguage: (language: 'en' | 'vi') => void;
}

export const useUIStore = create<UIState>((set) => ({
  theme: 'light',
  language: 'vi',
  soundEnabled: true,
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  setTheme: (theme) => set({ theme }),
  setLanguage: (language) => set({ language }),
}));
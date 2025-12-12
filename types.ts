
export enum UserRole {
  STUDENT = 'STUDENT',
  PARENT = 'PARENT',
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email?: string;
  role: UserRole;
  avatar?: string;
}

export interface StudentProfile extends User {
  grade: number; // 1-5
  parentId: string;
  totalXP: number;
  level: number;
  streak: number;
}

// Navigation Item Structure
export interface NavItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
  roles?: UserRole[];
}

// Common Component Props
export interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

// Curriculum Types
export interface BilingualText {
  en: string;
  vi: string;
}

export enum LessonType {
  LEARN = 'LEARN',
  REVIEW = 'REVIEW',
  TEST = 'TEST'
}

export enum ModuleType {
  STANDARD = 'STANDARD',
  FINAL_EXAM = 'FINAL_EXAM'
}

export interface Lesson {
  id: string;
  order: number;
  type: LessonType;
  title: BilingualText;
  duration: number; // minutes
  description?: BilingualText;
  isCompleted?: boolean; // Mock status
  isLocked?: boolean; // Mock status
}

export interface CurriculumModule {
  id: string;
  type?: ModuleType; // New field for module type (Standard vs Final Exam)
  title: BilingualText;
  description: BilingualText;
  
  // Visual Theme Props
  themeColor?: string; // Tailwind color class for background/accents
  icon?: string; // Emoji or icon identifier
  backgroundImage?: string; // URL for zone background

  mathObjectives: BilingualText[]; // What math skills they learn
  englishObjectives: {
    vocabulary: string[]; // Specific words
    sentences: string[];  // Sentence patterns
  };
  order: number;
  isLocked?: boolean;
  lessons: Lesson[]; // Detailed daily lessons
}

export interface GradeData {
  id: string;
  level: number; // 1-5
  title: BilingualText;
  description: string;
  color: string; // Tailwind color class (e.g., 'bg-blue-500')
  modules: CurriculumModule[];
}

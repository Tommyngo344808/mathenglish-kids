/**
 * Teacher Mode Types
 * Data structures for classroom management, assignments, and student tracking
 */

export interface Teacher {
  id: string;
  name: string;
  email: string;
  school?: string;
  createdAt: string;
}

export interface Classroom {
  id: string;
  name: string;
  grade: number; // 1-5
  teacherId: string;
  studentIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Student {
  id: string;
  name: string;
  email?: string;
  grade: number;
  classroomIds: string[];
  parentEmail?: string;
  createdAt: string;
}

export interface Assignment {
  id: string;
  title: string;
  description?: string;
  classroomId: string;
  teacherId: string;
  lessonIds: string[]; // Array of lesson IDs to complete
  dueDate?: string;
  assignedDate: string;
  studentIds: string[]; // Specific students or all in class
  status: 'active' | 'completed' | 'overdue';
}

export interface StudentProgress {
  studentId: string;
  assignmentId: string;
  lessonId: string;
  status: 'not-started' | 'in-progress' | 'completed';
  score?: number; // Percentage
  xpEarned: number;
  completedAt?: string;
  attempts: number;
  timeSpent: number; // minutes
}

export interface ClassroomStats {
  classroomId: string;
  totalStudents: number;
  activeStudents: number; // Logged in last 7 days
  averageProgress: number; // Percentage
  totalXP: number;
  completedLessons: number;
  averageScore: number;
}

export interface StudentReport {
  studentId: string;
  studentName: string;
  grade: number;
  totalXP: number;
  lessonsCompleted: number;
  averageScore: number;
  strengths: string[]; // Topics they excel at
  weaknesses: string[]; // Topics needing improvement
  recentActivity: {
    date: string;
    lessonId: string;
    score: number;
    xp: number;
  }[];
  progressByModule: {
    moduleId: string;
    moduleName: string;
    progress: number; // Percentage
    averageScore: number;
  }[];
}

export interface TeacherDashboardStats {
  totalClasses: number;
  totalStudents: number;
  activeStudents: number;
  totalAssignments: number;
  pendingAssignments: number;
  averageClassProgress: number;
  recentActivity: {
    type: 'assignment' | 'completion' | 'achievement';
    studentName: string;
    message: string;
    timestamp: string;
  }[];
  alerts: {
    type: 'warning' | 'info' | 'success';
    message: string;
    studentId?: string;
  }[];
}

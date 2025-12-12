import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  Teacher,
  Classroom,
  Student,
  Assignment,
  StudentProgress,
  ClassroomStats,
  StudentReport,
  TeacherDashboardStats,
} from '../types/teacher';

interface TeacherStore {
  // Current teacher
  currentTeacher: Teacher | null;
  
  // Data
  classrooms: Classroom[];
  students: Student[];
  assignments: Assignment[];
  studentProgress: StudentProgress[];
  
  // Actions - Teacher
  setCurrentTeacher: (teacher: Teacher) => void;
  
  // Actions - Classroom
  createClassroom: (classroom: Omit<Classroom, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateClassroom: (id: string, updates: Partial<Classroom>) => void;
  deleteClassroom: (id: string) => void;
  getClassroom: (id: string) => Classroom | undefined;
  
  // Actions - Student
  createStudent: (student: Omit<Student, 'id' | 'createdAt'>) => void;
  updateStudent: (id: string, updates: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  addStudentToClassroom: (studentId: string, classroomId: string) => void;
  removeStudentFromClassroom: (studentId: string, classroomId: string) => void;
  getStudentsByClassroom: (classroomId: string) => Student[];
  
  // Actions - Assignment
  createAssignment: (assignment: Omit<Assignment, 'id' | 'assignedDate'>) => void;
  updateAssignment: (id: string, updates: Partial<Assignment>) => void;
  deleteAssignment: (id: string) => void;
  getAssignmentsByClassroom: (classroomId: string) => Assignment[];
  
  // Actions - Progress
  updateStudentProgress: (progress: StudentProgress) => void;
  getStudentProgress: (studentId: string, assignmentId: string) => StudentProgress[];
  
  // Analytics
  getClassroomStats: (classroomId: string) => ClassroomStats;
  getStudentReport: (studentId: string) => StudentReport;
  getDashboardStats: () => TeacherDashboardStats;
}

export const useTeacherStore = create<TeacherStore>()(
  persist(
    (set, get) => ({
      currentTeacher: null,
      classrooms: [],
      students: [],
      assignments: [],
      studentProgress: [],
      
      setCurrentTeacher: (teacher) => set({ currentTeacher: teacher }),
      
      // Classroom Management
      createClassroom: (classroom) => {
        const newClassroom: Classroom = {
          ...classroom,
          id: `class-${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ classrooms: [...state.classrooms, newClassroom] }));
      },
      
      updateClassroom: (id, updates) => {
        set((state) => ({
          classrooms: state.classrooms.map((c) =>
            c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
          ),
        }));
      },
      
      deleteClassroom: (id) => {
        set((state) => ({
          classrooms: state.classrooms.filter((c) => c.id !== id),
          assignments: state.assignments.filter((a) => a.classroomId !== id),
        }));
      },
      
      getClassroom: (id) => {
        return get().classrooms.find((c) => c.id === id);
      },
      
      // Student Management
      createStudent: (student) => {
        const newStudent: Student = {
          ...student,
          id: `student-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ students: [...state.students, newStudent] }));
      },
      
      updateStudent: (id, updates) => {
        set((state) => ({
          students: state.students.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        }));
      },
      
      deleteStudent: (id) => {
        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
          studentProgress: state.studentProgress.filter((p) => p.studentId !== id),
        }));
      },
      
      addStudentToClassroom: (studentId, classroomId) => {
        const { students, classrooms } = get();
        const student = students.find((s) => s.id === studentId);
        const classroom = classrooms.find((c) => c.id === classroomId);
        
        if (student && classroom) {
          set((state) => ({
            students: state.students.map((s) =>
              s.id === studentId
                ? { ...s, classroomIds: [...s.classroomIds, classroomId] }
                : s
            ),
            classrooms: state.classrooms.map((c) =>
              c.id === classroomId
                ? { ...c, studentIds: [...c.studentIds, studentId] }
                : c
            ),
          }));
        }
      },
      
      removeStudentFromClassroom: (studentId, classroomId) => {
        set((state) => ({
          students: state.students.map((s) =>
            s.id === studentId
              ? { ...s, classroomIds: s.classroomIds.filter((id) => id !== classroomId) }
              : s
          ),
          classrooms: state.classrooms.map((c) =>
            c.id === classroomId
              ? { ...c, studentIds: c.studentIds.filter((id) => id !== studentId) }
              : c
          ),
        }));
      },
      
      getStudentsByClassroom: (classroomId) => {
        const { students, classrooms } = get();
        const classroom = classrooms.find((c) => c.id === classroomId);
        if (!classroom) return [];
        return students.filter((s) => classroom.studentIds.includes(s.id));
      },
      
      // Assignment Management
      createAssignment: (assignment) => {
        const newAssignment: Assignment = {
          ...assignment,
          id: `assign-${Date.now()}`,
          assignedDate: new Date().toISOString(),
        };
        set((state) => ({ assignments: [...state.assignments, newAssignment] }));
      },
      
      updateAssignment: (id, updates) => {
        set((state) => ({
          assignments: state.assignments.map((a) => (a.id === id ? { ...a, ...updates } : a)),
        }));
      },
      
      deleteAssignment: (id) => {
        set((state) => ({
          assignments: state.assignments.filter((a) => a.id !== id),
          studentProgress: state.studentProgress.filter((p) => p.assignmentId !== id),
        }));
      },
      
      getAssignmentsByClassroom: (classroomId) => {
        return get().assignments.filter((a) => a.classroomId === classroomId);
      },
      
      // Progress Tracking
      updateStudentProgress: (progress) => {
        set((state) => {
          const existing = state.studentProgress.findIndex(
            (p) =>
              p.studentId === progress.studentId &&
              p.assignmentId === progress.assignmentId &&
              p.lessonId === progress.lessonId
          );
          
          if (existing >= 0) {
            const updated = [...state.studentProgress];
            updated[existing] = progress;
            return { studentProgress: updated };
          } else {
            return { studentProgress: [...state.studentProgress, progress] };
          }
        });
      },
      
      getStudentProgress: (studentId, assignmentId) => {
        return get().studentProgress.filter(
          (p) => p.studentId === studentId && p.assignmentId === assignmentId
        );
      },
      
      // Analytics
      getClassroomStats: (classroomId) => {
        const { students, studentProgress, classrooms } = get();
        const classroom = classrooms.find((c) => c.id === classroomId);
        if (!classroom) {
          return {
            classroomId,
            totalStudents: 0,
            activeStudents: 0,
            averageProgress: 0,
            totalXP: 0,
            completedLessons: 0,
            averageScore: 0,
          };
        }
        
        const classStudents = students.filter((s) => classroom.studentIds.includes(s.id));
        const classProgress = studentProgress.filter((p) =>
          classStudents.some((s) => s.id === p.studentId)
        );
        
        const completedLessons = classProgress.filter((p) => p.status === 'completed').length;
        const totalXP = classProgress.reduce((sum, p) => sum + p.xpEarned, 0);
        const scores = classProgress.filter((p) => p.score !== undefined).map((p) => p.score!);
        const averageScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
        
        return {
          classroomId,
          totalStudents: classStudents.length,
          activeStudents: classStudents.length, // TODO: Calculate based on last login
          averageProgress: completedLessons > 0 ? (completedLessons / (classStudents.length * 40)) * 100 : 0,
          totalXP,
          completedLessons,
          averageScore,
        };
      },
      
      getStudentReport: (studentId) => {
        const { students, studentProgress } = get();
        const student = students.find((s) => s.id === studentId);
        if (!student) {
          return {
            studentId,
            studentName: 'Unknown',
            grade: 1,
            totalXP: 0,
            lessonsCompleted: 0,
            averageScore: 0,
            strengths: [],
            weaknesses: [],
            recentActivity: [],
            progressByModule: [],
          };
        }
        
        const progress = studentProgress.filter((p) => p.studentId === studentId);
        const completed = progress.filter((p) => p.status === 'completed');
        const scores = progress.filter((p) => p.score !== undefined).map((p) => p.score!);
        
        return {
          studentId,
          studentName: student.name,
          grade: student.grade,
          totalXP: progress.reduce((sum, p) => sum + p.xpEarned, 0),
          lessonsCompleted: completed.length,
          averageScore: scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0,
          strengths: [], // TODO: Analyze by topic
          weaknesses: [], // TODO: Analyze by topic
          recentActivity: [], // TODO: Get recent completions
          progressByModule: [], // TODO: Group by module
        };
      },
      
      getDashboardStats: () => {
        const { classrooms, students, assignments, studentProgress } = get();
        
        const totalStudents = students.length;
        const activeAssignments = assignments.filter((a) => a.status === 'active').length;
        const completed = studentProgress.filter((p) => p.status === 'completed').length;
        
        return {
          totalClasses: classrooms.length,
          totalStudents,
          activeStudents: totalStudents, // TODO: Calculate based on last login
          totalAssignments: assignments.length,
          pendingAssignments: activeAssignments,
          averageClassProgress: completed > 0 ? (completed / (totalStudents * 40)) * 100 : 0,
          recentActivity: [], // TODO: Get recent activity
          alerts: [], // TODO: Generate alerts
        };
      },
    }),
    {
      name: 'teacher-storage',
    }
  )
);

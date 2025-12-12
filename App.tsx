import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuthStore } from './stores/useAuthStore';
import { UserRole } from './types';
import Header from './components/Header';
import Landing from './pages/Landing';
import RoleSelection from './pages/RoleSelection';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import StudentLayout from './components/layout/StudentLayout';
import StudentDashboard from './pages/Student/StudentDashboard';
import LearningPath from './pages/Student/LearningPath';
import LessonPlayer from './pages/Student/LessonPlayer';
import Achievements from './pages/Student/Achievements';
import AvatarCustomization from './pages/Student/AvatarCustomization';
import ParentDashboard from './pages/Parent/ParentDashboard';
import VocabularyReview from './pages/Student/VocabularyReview';
import Leaderboard from './pages/Student/Leaderboard';
import TeacherLayout from './components/layout/TeacherLayout';
import TeacherDashboard from './pages/Teacher/TeacherDashboard';
import ClassManagement from './pages/Teacher/ClassManagement';
import Assignments from './pages/Teacher/Assignments';
import ProgressTracking from './pages/Teacher/ProgressTracking';
import Reports from './pages/Teacher/Reports';
import StudentDetails from './pages/Teacher/StudentDetails';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: UserRole[] }) => {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />; // Or unauthorized page
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen font-sans text-slate-900">
        <Routes>
          {/* Public Routes - Wrapped with Header */}
          <Route element={
            <>
              <Header />
              <main className="pt-[72px]">
                <OutletWithHeader />
              </main>
            </>
          }>
            <Route path="/" element={<Landing />} />
            <Route path="/role-select" element={<RoleSelection />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Student Routes - Protected with StudentLayout */}
          <Route path="/student" element={
            <ProtectedRoute allowedRoles={[UserRole.STUDENT]}>
              <StudentLayout />
            </ProtectedRoute>
          }>
            <Route index element={<StudentDashboard />} />
            <Route path="learn" element={<LearningPath />} />
            <Route path="lesson/:lessonId" element={<LessonPlayer />} />
            <Route path="vocabulary" element={<VocabularyReview />} />
            <Route path="achievements" element={<Achievements />} />
            <Route path="avatar" element={<AvatarCustomization />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="profile" element={<div className="p-10">Profile Component</div>} />
          </Route>

          {/* Parent Routes */}
          <Route path="/parent" element={
            <ProtectedRoute allowedRoles={[UserRole.PARENT]}>
              <ParentDashboard />
            </ProtectedRoute>
          } />

          {/* Teacher Routes - Protected with TeacherLayout */}
          <Route path="/teacher" element={
            <ProtectedRoute allowedRoles={[UserRole.TEACHER]}>
              <TeacherLayout />
            </ProtectedRoute>
          }>
            <Route index element={<TeacherDashboard />} />
            <Route path="classes" element={<ClassManagement />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="progress" element={<ProgressTracking />} />
            <Route path="reports" element={<Reports />} />
            <Route path="student/:studentId" element={<StudentDetails />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
};

// Helper to render outlet inside the public layout
const OutletWithHeader = () => <Outlet />;

export default App;
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import ProtectedRoute from './components/ProtectedRoute';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import CourseCatalog from './pages/CourseCatalog';

import StudentDashboard from './pages/student/Dashboard';
import StudentMyCourses from './pages/student/MyCourses';
import CourseLearning from './pages/student/CourseLearning';
import StudentForums from './pages/student/Forums';
import AIAssistant from './pages/student/AIAssistant';
import Streaks from './pages/student/Streaks';
import SocialLearning from './pages/student/SocialLearning';
import Certificates from './pages/student/Certificates';
import StudentProfile from './pages/student/Profile';

import InstructorDashboard from './pages/instructor/Dashboard';
import InstructorMyCourses from './pages/instructor/MyCourses';
import CreateCourse from './pages/instructor/CreateCourse';
import StudentProgress from './pages/instructor/StudentProgress';

import AdminDashboard from './pages/admin/Dashboard';
import UserManagement from './pages/admin/UserManagement';

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/courses" element={<CourseCatalog />} />

            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/courses"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentMyCourses />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/course/:courseId"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <CourseLearning />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/forums"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentForums />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/ai-assistant"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <AIAssistant />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/streaks"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <Streaks />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/social"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <SocialLearning />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/certificates"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <Certificates />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/profile"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentProfile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/instructor/dashboard"
              element={
                <ProtectedRoute allowedRoles={['instructor']}>
                  <InstructorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/instructor/courses"
              element={
                <ProtectedRoute allowedRoles={['instructor']}>
                  <InstructorMyCourses />
                </ProtectedRoute>
              }
            />
            <Route
              path="/instructor/create-course"
              element={
                <ProtectedRoute allowedRoles={['instructor']}>
                  <CreateCourse />
                </ProtectedRoute>
              }
            />
            <Route
              path="/instructor/course/:courseId"
              element={
                <ProtectedRoute allowedRoles={['instructor']}>
                  <CreateCourse />
                </ProtectedRoute>
              }
            />
            <Route
              path="/instructor/students"
              element={
                <ProtectedRoute allowedRoles={['instructor']}>
                  <StudentProgress />
                </ProtectedRoute>
              }
            />
            <Route
              path="/instructor/forums"
              element={
                <ProtectedRoute allowedRoles={['instructor']}>
                  <StudentForums />
                </ProtectedRoute>
              }
            />
            <Route
              path="/instructor/profile"
              element={
                <ProtectedRoute allowedRoles={['instructor']}>
                  <StudentProfile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <UserManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/courses"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <InstructorMyCourses />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/analytics"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;

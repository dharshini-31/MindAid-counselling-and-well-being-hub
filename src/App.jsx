/**
 * Main App Component
 * Sets up routing and context providers
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { USER_ROLES } from './utils/constants';

// Pages
import { HomePage } from './pages/HomePage';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import {
  Counsellors,
  CounsellorProfile,
  Bookings,
  Chat,
  MoodTracker,
  Exercises,
  Resources,
  Journal,
  Profile,
  Help,
  PrivacyPolicy,
  TermsOfService,
  AdminDashboard,
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/counsellors" element={<Counsellors />} />
            <Route path="/counsellors/:id" element={<CounsellorProfile />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/help" element={<Help />} />
            <Route path="/legal/privacy" element={<PrivacyPolicy />} />
            <Route path="/legal/terms" element={<TermsOfService />} />

            {/* Protected Routes - Client */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={[USER_ROLES.CLIENT, USER_ROLES.COUNSELLOR, USER_ROLES.ADMIN]}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/bookings"
              element={
                <ProtectedRoute allowedRoles={[USER_ROLES.CLIENT, USER_ROLES.COUNSELLOR]}>
                  <Bookings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/chat"
              element={
                <ProtectedRoute allowedRoles={[USER_ROLES.CLIENT, USER_ROLES.COUNSELLOR]}>
                  <Chat />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mood-tracker"
              element={
                <ProtectedRoute allowedRoles={[USER_ROLES.CLIENT]}>
                  <MoodTracker />
                </ProtectedRoute>
              }
            />
            <Route
              path="/exercises"
              element={
                <ProtectedRoute allowedRoles={[USER_ROLES.CLIENT]}>
                  <Exercises />
                </ProtectedRoute>
              }
            />
            <Route
              path="/journal"
              element={
                <ProtectedRoute allowedRoles={[USER_ROLES.CLIENT]}>
                  <Journal />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute allowedRoles={[USER_ROLES.CLIENT, USER_ROLES.COUNSELLOR, USER_ROLES.ADMIN]}>
                  <Profile />
                </ProtectedRoute>
              }
            />

            {/* Protected Routes - Admin */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;

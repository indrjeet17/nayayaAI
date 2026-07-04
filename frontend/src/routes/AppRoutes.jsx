import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Layouts
import CitizenLayout from '../layouts/CitizenLayout';
import LawyerLayout from '../layouts/LawyerLayout';
import AdminLayout from '../layouts/AdminLayout';
import GuestLayout from '../layouts/GuestLayout';
import AuthLayout from '../layout/AuthLayout';
import RoleProtectedRoute from './RoleProtectedRoute';

// Public / Auth Pages
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import NotFound from '../pages/NotFound';
import Maintenance from '../pages/Maintenance';

// Guest Page
import GuestLanding from '../pages/guest/Landing';

// Citizen Pages
import CitizenDashboard from '../pages/citizen/Dashboard';
import Chat from '../pages/Chat';
import DocumentGenerator from '../pages/DocumentGenerator';
import ComplaintAssistant from '../pages/ComplaintAssistant';
import RightsLibrary from '../pages/RightsLibrary';
import DocumentScanner from '../pages/DocumentScanner';
import NearbyServices from '../pages/NearbyServices';
import LawyerConsultation from '../pages/LawyerConsultation';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';

// Lawyer Pages
import LawyerDashboard from '../pages/lawyer/Dashboard';
import Clients from '../pages/lawyer/Clients';
import Appointments from '../pages/lawyer/Appointments';
import DocumentReviews from '../pages/lawyer/DocumentReviews';
import CaseNotes from '../pages/lawyer/CaseNotes';
import Payments from '../pages/lawyer/Payments';
import Reviews from '../pages/lawyer/Reviews';
import Analytics from '../pages/lawyer/Analytics';

// Admin Pages
import AdminDashboard from '../pages/admin/Dashboard';
import Users from '../pages/admin/Users';
import Lawyers from '../pages/admin/Lawyers';
import Approvals from '../pages/admin/Approvals';
import Articles from '../pages/admin/Articles';
import Templates from '../pages/admin/Templates';
import Complaints from '../pages/admin/Complaints';
import AdminAppointments from '../pages/admin/Appointments';
import Reports from '../pages/admin/Reports';
import AdminAnalytics from '../pages/admin/Analytics';
import AiUsage from '../pages/admin/AiUsage';
import AuditLogs from '../pages/admin/AuditLogs';

// Helper component to redirect logged in users to their workspace
const HomeRedirect = () => {
  const { user } = useAuth();
  if (user && user.role !== 'guest') {
    return <Navigate to={`/${user.role}/dashboard`} replace />;
  }
  return <GuestLanding />;
};

// Helper component to redirect `/dashboard` request to correct workspace
const DashboardRedirect = () => {
  const { user } = useAuth();
  if (!user || user.role === 'guest') {
    return <Navigate to="/login" replace />;
  }
  return <Navigate to={`/${user.role}/dashboard`} replace />;
};

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Landing / Guest Pages */}
      <Route element={<GuestLayout />}>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/public" element={<HomeRedirect />} />
        <Route path="/maintenance" element={<Maintenance />} />
      </Route>

      {/* Auth Pages */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      {/* Legacy Dashboard redirect */}
      <Route path="/dashboard" element={<DashboardRedirect />} />

      {/* Citizen Workspace */}
      <Route
        path="/citizen"
        element={
          <RoleProtectedRoute allowedRoles={['citizen']}>
            <CitizenLayout />
          </RoleProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<CitizenDashboard />} />
        <Route path="chat" element={<Chat />} />
        <Route path="documents" element={<DocumentGenerator />} />
        <Route path="complaint" element={<ComplaintAssistant />} />
        <Route path="rights" element={<RightsLibrary />} />
        <Route path="scanner" element={<DocumentScanner />} />
        <Route path="nearby" element={<NearbyServices />} />
        <Route path="lawyers" element={<LawyerConsultation />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Lawyer Workspace */}
      <Route
        path="/lawyer"
        element={
          <RoleProtectedRoute allowedRoles={['lawyer']}>
            <LawyerLayout />
          </RoleProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<LawyerDashboard />} />
        <Route path="clients" element={<Clients />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="calendar" element={<Appointments />} />
        <Route path="messages" element={<CaseNotes />} />
        <Route path="document-reviews" element={<DocumentReviews />} />
        <Route path="templates" element={<DocumentReviews />} />
        <Route path="case-notes" element={<CaseNotes />} />
        <Route path="availability" element={<Appointments />} />
        <Route path="payments" element={<Payments />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Admin Workspace */}
      <Route
        path="/admin"
        element={
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </RoleProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="lawyers" element={<Lawyers />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="articles" element={<Articles />} />
        <Route path="templates" element={<Templates />} />
        <Route path="complaints" element={<Complaints />} />
        <Route path="appointments" element={<AdminAppointments />} />
        <Route path="reports" element={<Reports />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="ai-usage" element={<AiUsage />} />
        <Route path="audit-logs" element={<AuditLogs />} />
        <Route path="settings" element={<Settings />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      {/* Fallback Catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;

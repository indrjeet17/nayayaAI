import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import AppLayout from '../layout/AppLayout';
import AuthLayout from '../layout/AuthLayout';
import DashboardLayout from '../layout/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';

// Pages
import Landing from '../pages/Landing';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Dashboard from '../pages/Dashboard';
import Chat from '../pages/Chat';
import DocumentGenerator from '../pages/DocumentGenerator';
import RightsLibrary from '../pages/RightsLibrary';
import DocumentScanner from '../pages/DocumentScanner';
import ComplaintAssistant from '../pages/ComplaintAssistant';
import LawyerConsultation from '../pages/LawyerConsultation';
import NearbyServices from '../pages/NearbyServices';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
import AdminDashboard from '../pages/AdminDashboard';
import NotFound from '../pages/NotFound';
import Maintenance from '../pages/Maintenance';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages Layout */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/maintenance" element={<Maintenance />} />
      </Route>

      {/* Auth Pages Layout */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      {/* Protected Dashboard Pages Layout */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="chat" element={<Chat />} />
        <Route path="documents" element={<DocumentGenerator />} />
        <Route path="rights" element={<RightsLibrary />} />
        <Route path="scanner" element={<DocumentScanner />} />
        
        {/* Citizen & Admin only routes */}
        <Route 
          path="complaint" 
          element={
            <ProtectedRoute allowedRoles={['citizen', 'admin']}>
              <ComplaintAssistant />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="nearby" 
          element={
            <ProtectedRoute allowedRoles={['citizen', 'admin']}>
              <NearbyServices />
            </ProtectedRoute>
          } 
        />
        
        <Route path="lawyers" element={<LawyerConsultation />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        
        {/* Admin only routes */}
        <Route 
          path="admin" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
      </Route>

      {/* Fallback Catch-all Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;

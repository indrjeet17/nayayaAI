import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ScreenLoader } from '../components/ui/Loader';
import { ROLES } from '../constants/roles';

export const RoleProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return <ScreenLoader />;
  }

  // If GUEST is allowed, let unauthenticated users through, but check if logged in
  if (allowedRoles.includes(ROLES.GUEST)) {
    // If user is authenticated, they should probably go to their dashboard instead of guest pages
    // (though we can let them see the landing page, etc.)
    return children;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect authorized users to their respective dashboards
    if (user.role === ROLES.CITIZEN) {
      return <Navigate to="/citizen/dashboard" replace />;
    } else if (user.role === ROLES.LAWYER) {
      return <Navigate to="/lawyer/dashboard" replace />;
    } else if (user.role === ROLES.ADMIN) {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RoleProtectedRoute;

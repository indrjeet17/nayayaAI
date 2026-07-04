import React, { createContext, useContext } from 'react';
import { useAuth } from './AuthContext';
import { ROLES } from '../constants/roles';
import { hasPermission as checkPermission, permissions } from '../utils/permissions';

const RoleContext = createContext();

export const RoleProvider = ({ children }) => {
  const { user } = useAuth();
  const role = user?.role || ROLES.GUEST;

  const hasPermission = (permission) => {
    return checkPermission(role, permission);
  };

  return (
    <RoleContext.Provider value={{ role, user, permissions: permissions[role] || [], hasPermission }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};

export default RoleContext;

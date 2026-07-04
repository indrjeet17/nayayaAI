import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user session exists in localStorage
    const storedUser = localStorage.getItem('nyaya-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock verification
    let role = 'citizen';
    let name = 'Aarav Patel';
    
    if (email.startsWith('lawyer')) {
      role = 'lawyer';
      name = 'Adv. Rohan Sharma';
    } else if (email.startsWith('admin')) {
      role = 'admin';
      name = 'System Administrator';
    }

    const mockUser = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name,
      email,
      role,
      avatar: null,
      joinedAt: '2026-01-15',
    };

    setUser(mockUser);
    localStorage.setItem('nyaya-user', JSON.stringify(mockUser));
    setLoading(false);
    return mockUser;
  };

  const signup = async (name, email, password, role) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const mockUser = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name,
      email,
      role, // 'citizen' or 'lawyer'
      avatar: null,
      joinedAt: new Date().toISOString().split('T')[0],
    };

    setUser(mockUser);
    localStorage.setItem('nyaya-user', JSON.stringify(mockUser));
    setLoading(false);
    return mockUser;
  };

  const logout = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setUser(null);
    localStorage.removeItem('nyaya-user');
    setLoading(false);
  };

  const updateProfile = async (updates) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('nyaya-user', JSON.stringify(updatedUser));
    setLoading(false);
    return updatedUser;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

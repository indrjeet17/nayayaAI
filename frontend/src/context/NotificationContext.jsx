import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Welcome to NyayaAI',
      description: 'Your account has been set up successfully. Explore the AI Legal Chat to start.',
      time: '2 hours ago',
      read: false,
      type: 'success',
    },
    {
      id: 2,
      title: 'Upcoming Legal Consultation',
      description: 'Reminder: Consultation with Adv. Rohan Sharma is scheduled for tomorrow at 10:00 AM.',
      time: '5 hours ago',
      read: false,
      type: 'info',
    },
    {
      id: 3,
      title: 'Smart Document Saved',
      description: 'Your Employment Complaint Draft has been compiled and saved to your profile.',
      time: '1 day ago',
      read: true,
      type: 'success',
    },
  ]);

  const showToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const addNotification = (title, description, type = 'info') => {
    const newNotif = {
      id: Date.now(),
      title,
      description,
      time: 'Just now',
      read: false,
      type,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  return (
    <NotificationContext.Provider
      value={{
        toasts,
        notifications,
        showToast,
        removeToast,
        markAsRead,
        markAllAsRead,
        addNotification,
        unreadCount: notifications.filter((n) => !n.read).length,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

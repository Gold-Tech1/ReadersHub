import React, { createContext, useContext, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { v4 as uuidv4 } from 'uuid';

// Create Notification context with default methods and state
const NotificationContext = createContext({
  notifications: [],
  addNotification: () => {},
  removeNotification: () => {},
  clearNotifications: () => {},
});

export const NotificationProvider = ({ children, defaultDuration = 5000 }) => {
  const [notifications, setNotifications] = useState([]);

  // Add a new notification
  const addNotification = useCallback(
    (message, options = {}) => {
      const {
        type = 'info',
        duration = defaultDuration,
        position = 'top-right',
        dismissible = true,
      } = options;

      const id = uuidv4();

      setNotifications((prev) => [
        ...prev,
        {
          id,
          message,
          type,
          duration,
          position,
          dismissible,
        },
      ]);

      return id;
    },
    [defaultDuration]
  );

  // Remove a notification by ID
  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  // Clear all notifications
  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  // Helper methods for common notification types
  const notificationHelpers = {
    success: (message, options) =>
      addNotification(message, { ...options, type: 'success' }),
    error: (message, options) =>
      addNotification(message, { ...options, type: 'error' }),
    warning: (message, options) =>
      addNotification(message, { ...options, type: 'warning' }),
    info: (message, options) =>
      addNotification(message, { ...options, type: 'info' }),
  };

  const value = {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications,
    ...notificationHelpers,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

NotificationProvider.propTypes = {
  children: PropTypes.node.isRequired,
  defaultDuration: PropTypes.number,
};

// Custom hook for consuming the notification context
export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

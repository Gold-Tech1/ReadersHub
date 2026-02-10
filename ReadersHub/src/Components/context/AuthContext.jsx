import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';

// Initial auth state
const initialAuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

// Create Auth context with default values and methods
const AuthContext = createContext({
  ...initialAuthState,
  login: () => Promise.resolve(),
  logout: () => {},
  register: () => Promise.resolve(),
  refreshToken: () => Promise.resolve(),
});

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(initialAuthState);

  // Initialize auth state (e.g. from localStorage)
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user') || 'null');

        if (token && user) {
          // Optionally validate token here (e.g., via API)
          setAuthState({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } else {
          setAuthState(prev => ({ ...prev, isLoading: false }));
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        setAuthState(prev => ({ ...prev, isLoading: false }));
      }
    };

    initializeAuth();
  }, []);

  // Login method
  const login = useCallback(async (credentials) => {
    try {
      // TODO: Replace with actual API call to backend
      const response = await mockLoginApi(credentials);

      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));

      setAuthState({
        user: response.user,
        token: response.token,
        isAuthenticated: true,
        isLoading: false,
      });

      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }, []);

  // Register method
  const register = useCallback(async (userData) => {
    try {
      // TODO: Replace with actual API call to backend
      const response = await mockRegisterApi(userData);
      return { success: true, data: response };
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }, []);

  // Logout method
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  }, []);

  // Refresh token method
  const refreshToken = useCallback(async () => {
    try {
      // TODO: Replace with actual API call to refresh token
      const response = await mockRefreshTokenApi(authState.token);

      localStorage.setItem('token', response.token);
      setAuthState(prev => ({
        ...prev,
        token: response.token,
      }));

      return response.token;
    } catch (error) {
      logout(); // Force logout if refresh fails
      throw error;
    }
  }, [authState.token, logout]);

  const value = {
    ...authState,
    login,
    logout,
    register,
    refreshToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// Mock APIs for demonstration purposes (replace with real APIs)
const mockLoginApi = (credentials) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: 'mock-jwt-token',
        user: { id: '1', email: credentials.email, role: 'user' },
      });
    }, 500);
  });
};

const mockRegisterApi = (userData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: '1', ...userData });
    }, 500);
  });
};

const mockRefreshTokenApi = (oldToken) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ token: `new-${oldToken}` });
    }, 500);
  });
};

// Custom hook to use Auth context easily
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

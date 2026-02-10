import api from './api';

const authService = {
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      // You may want to store the token here or do it in your calling code
      return {
        token: response.token,
        user: response.user,
      };
    } catch (error) {
      // Handle or rethrow error for UI to catch
      throw new Error(error || 'Login failed');
    }
  },

  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response;
    } catch (error) {
      throw new Error(error || 'Registration failed');
    }
  },

  verifyToken: async (token) => {
    try {
      const response = await api.get('/auth/verify', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.user;
    } catch (error) {
      throw new Error(error || 'Token verification failed');
    }
  },

  logout: async () => {
    try {
      // Optional: Call API to invalidate token server-side
      await api.post('/auth/logout');
      // Optionally clear token from localStorage here or in calling code
      // localStorage.removeItem('token');
    } catch (error) {
      // You can choose to ignore or throw error here
      console.error('Logout failed', error);
    }
  },

  refreshToken: async () => {
    try {
      const response = await api.post('/auth/refresh');
      return response.token;
    } catch (error) {
      throw new Error(error || 'Token refresh failed');
    }
  },
};

export default authService;

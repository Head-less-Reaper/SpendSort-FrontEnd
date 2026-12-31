import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import apiClient, { setAuthToken, getAuthToken } from '../api/client.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Hydrate user profile from backend
  const fetchCurrentUser = useCallback(async () => {
    try {
      const response = await apiClient.get('/users/me');
      const userData = response.data?.data?.user || response.data?.user;
      setUser(userData);
      return userData;
    } catch (error) {
      // 401 is handled automatically by apiClient interceptor
      setUser(null);
      setAuthToken(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial session hydration on app load
  useEffect(() => {
    const initAuth = async () => {
      const existingToken = getAuthToken();
      // If we have a stored token or potential HTTP-only cookie, try fetching profile
      if (existingToken) {
        setAuthToken(existingToken);
      }
      await fetchCurrentUser();
    };

    initAuth();

    // Listen for silent refresh expiry event
    const handleSessionExpired = () => {
      setUser(null);
      setAuthToken(null);
      setAuthError('Your session has expired. Please log in again.');
    };

    window.addEventListener('auth:session_expired', handleSessionExpired);
    return () => {
      window.removeEventListener('auth:session_expired', handleSessionExpired);
    };
  }, [fetchCurrentUser]);

  // Login handler
  const login = async (email, password) => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      const { user: loggedInUser, accessToken } = response.data?.data || {};

      if (accessToken) {
        setAuthToken(accessToken);
      }
      setUser(loggedInUser);
      return { success: true, user: loggedInUser };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.msg ||
        'Failed to log in. Please check your credentials.';
      setAuthError(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  };

  // Register handler
  const register = async ({ fullName, username, email, password }) => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const response = await apiClient.post('/auth/register', {
        fullName: fullName || username,
        username,
        email,
        password,
      });

      // After successful registration, log user in immediately
      const loginResult = await login(email, password);
      if (loginResult.success) {
        return { success: true, user: loginResult.user };
      }

      return {
        success: true,
        message: response.data?.message || 'Registration successful!',
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.msg ||
        'Registration failed. Please check your details.';
      setAuthError(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  };

  // Logout handler
  const logout = async () => {
    setIsLoading(true);
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.warn('Logout server request failed:', error);
    } finally {
      setUser(null);
      setAuthToken(null);
      setAuthError(null);
      setIsLoading(false);
    }
  };

  // Profile update sync helper
  const updateUserState = (updatedUserData) => {
    setUser((prev) => ({ ...prev, ...updatedUserData }));
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    authError,
    setAuthError,
    login,
    register,
    logout,
    refreshUser: fetchCurrentUser,
    updateUserState,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;

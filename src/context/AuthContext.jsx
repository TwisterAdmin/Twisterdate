import React, { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { mockDatabase } from '../utils/mockDatabase';
import { validateEmail, validatePassword } from '../utils/validation';

const AuthContext = createContext();

/**
 * Custom hook to use the Auth context
 * @returns {Object} Auth context value
 * @throws {Error} If used outside of AuthProvider
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

/**
 * Authentication Provider Component
 * Manages user authentication state and provides auth methods
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Initialize auth state from localStorage on mount
   */
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const savedUser = localStorage.getItem('twister_user');
        const rememberMe = localStorage.getItem('twister_remember_me');
        
        if (savedUser && rememberMe === 'true') {
          const userData = JSON.parse(savedUser);
          setUser(userData);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        localStorage.removeItem('twister_user');
        localStorage.removeItem('twister_remember_me');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  /**
   * Login with email and password
   * @param {string} email - User email
   * @param {string} password - User password
   * @param {boolean} rememberMe - Whether to persist login
   * @returns {Promise<Object>} User data
   * @throws {Error} If login fails
   */
  const login = async (email, password, rememberMe = false) => {
    setLoading(true);
    setError(null);

    try {
      // Validate input
      if (!validateEmail(email)) {
        throw new Error('Please enter a valid email address');
      }
      if (!validatePassword(password)) {
        throw new Error('Password must be at least 6 characters long');
      }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check credentials against mock database
      const userData = mockDatabase.authenticateUser(email, password);
      
      if (!userData) {
        throw new Error('Invalid email or password');
      }

      // Update user login timestamp
      const updatedUser = mockDatabase.updateUser(userData.id, {
        lastLogin: new Date().toISOString()
      });

      setUser(updatedUser);

      // Persist user data if remember me is checked
      if (rememberMe) {
        localStorage.setItem('twister_user', JSON.stringify(updatedUser));
        localStorage.setItem('twister_remember_me', 'true');
      } else {
        sessionStorage.setItem('twister_user', JSON.stringify(updatedUser));
      }

      return updatedUser;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Register new user
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} Created user data
   * @throws {Error} If registration fails
   */
  const signup = async (userData) => {
    setLoading(true);
    setError(null);

    try {
      const { name, email, password, confirmPassword } = userData;

      // Validate input
      if (!name || name.trim().length < 2) {
        throw new Error('Name must be at least 2 characters long');
      }
      if (!validateEmail(email)) {
        throw new Error('Please enter a valid email address');
      }
      if (!validatePassword(password)) {
        throw new Error('Password must be at least 6 characters long');
      }
      if (password !== confirmPassword) {
        throw new Error('Passwords do not match');
      }

      // Check if user already exists
      if (mockDatabase.getUserByEmail(email)) {
        throw new Error('An account with this email already exists');
      }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1200));

      // Create new user
      const newUser = mockDatabase.createUser({
        name: name.trim(),
        email: email.toLowerCase(),
        password,
        authMethod: 'email'
      });

      setUser(newUser);
      sessionStorage.setItem('twister_user', JSON.stringify(newUser));

      return newUser;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Login with Google OAuth (Mock implementation)
   * @returns {Promise<Object>} User data
   * @throws {Error} If Google login fails
   */
  const loginWithGoogle = async () => {
    setLoading(true);
    setError(null);

    try {
      // Simulate Google OAuth flow
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock Google user data
      const googleUserData = {
        name: 'Google User',
        email: 'user@gmail.com',
        authMethod: 'google',
        avatar: 'https://via.placeholder.com/150/4ECDC4/FFFFFF?text=GU'
      };

      // Check if user exists, create if not
      let user = mockDatabase.getUserByEmail(googleUserData.email);
      if (!user) {
        user = mockDatabase.createUser(googleUserData);
      } else {
        user = mockDatabase.updateUser(user.id, {
          lastLogin: new Date().toISOString()
        });
      }

      setUser(user);
      sessionStorage.setItem('twister_user', JSON.stringify(user));

      return user;
    } catch (error) {
      setError('Google login failed. Please try again.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Send password reset email (Mock implementation)
   * @param {string} email - User email
   * @returns {Promise<void>}
   * @throws {Error} If reset fails
   */
  const resetPassword = async (email) => {
    setLoading(true);
    setError(null);

    try {
      if (!validateEmail(email)) {
        throw new Error('Please enter a valid email address');
      }

      const user = mockDatabase.getUserByEmail(email);
      if (!user) {
        throw new Error('No account found with this email address');
      }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // In a real app, this would send an email
      console.log(`Password reset email sent to ${email}`);
      
      return { message: 'Password reset email sent successfully' };
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logout user
   */
  const logout = () => {
    setUser(null);
    setError(null);
    localStorage.removeItem('twister_user');
    localStorage.removeItem('twister_remember_me');
    sessionStorage.removeItem('twister_user');
  };

  /**
   * Update user profile
   * @param {Object} updates - User data updates
   * @returns {Promise<Object>} Updated user data
   */
  const updateProfile = async (updates) => {
    setLoading(true);
    setError(null);

    try {
      if (!user) {
        throw new Error('No user logged in');
      }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));

      const updatedUser = mockDatabase.updateUser(user.id, updates);
      setUser(updatedUser);

      // Update stored user data
      const rememberMe = localStorage.getItem('twister_remember_me');
      if (rememberMe === 'true') {
        localStorage.setItem('twister_user', JSON.stringify(updatedUser));
      } else {
        sessionStorage.setItem('twister_user', JSON.stringify(updatedUser));
      }

      return updatedUser;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Clear any auth errors
   */
  const clearError = () => {
    setError(null);
  };

  const value = {
    user,
    loading,
    error,
    login,
    signup,
    loginWithGoogle,
    resetPassword,
    logout,
    updateProfile,
    clearError,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired
};
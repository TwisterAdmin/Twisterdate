import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockDatabase } from '../utils/mockDatabase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('twister_user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('twister_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password, rememberMe = false) => {
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const userData = mockDatabase.authenticateUser(email, password);
      if (userData) {
        setUser(userData);
        
        // Store in localStorage or sessionStorage based on rememberMe
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem('twister_user', JSON.stringify(userData));
        
        return { success: true };
      } else {
        return { success: false, error: 'Invalid email or password' };
      }
    } catch (error) {
      return { success: false, error: 'Login failed. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      // Simulate Google OAuth
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockGoogleUser = {
        id: `google_${Date.now()}`,
        name: 'Google User',
        email: 'user@gmail.com',
        authMethod: 'google',
        createdAt: new Date().toISOString(),
      };

      const userData = mockDatabase.createUser(mockGoogleUser);
      setUser(userData);
      localStorage.setItem('twister_user', JSON.stringify(userData));
      
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Google login failed. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (userData) => {
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1200));
      
      // Check if user already exists
      if (mockDatabase.getUserByEmail(userData.email)) {
        return { success: false, error: 'User with this email already exists' };
      }

      const newUser = mockDatabase.createUser({
        ...userData,
        authMethod: 'email',
        createdAt: new Date().toISOString(),
      });

      setUser(newUser);
      localStorage.setItem('twister_user', JSON.stringify(newUser));
      
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Signup failed. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('twister_user');
    sessionStorage.removeItem('twister_user');
  };

  const forgotPassword = async (email) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const userData = mockDatabase.getUserByEmail(email);
      if (userData) {
        // In a real app, this would send an email
        return { success: true, message: 'Password reset email sent!' };
      } else {
        return { success: false, error: 'No account found with this email address' };
      }
    } catch (error) {
      return { success: false, error: 'Failed to send reset email. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    login,
    loginWithGoogle,
    signup,
    logout,
    forgotPassword,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
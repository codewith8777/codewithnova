import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '../types';
import { AuthService } from '../services/mockBackend';

const AuthContext = createContext<AuthState | undefined>(undefined);

export const AuthProvider = ({ children }: { children?: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check for persisted session on load
  useEffect(() => {
    const storedUser = localStorage.getItem('code_nova_user');
    if (storedUser) {
      // We re-verify against the "DB" to ensure we get the latest profile updates
      // In a real app, we would use a token, but here we use the stored user object
      const parsedUser = JSON.parse(storedUser);
      // Optional: You could re-fetch from AuthService here
      setUser(parsedUser);
    }
  }, []);

  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const loggedInUser = await AuthService.mockLogin(email, password);
      setUser(loggedInUser);
      localStorage.setItem('code_nova_user', JSON.stringify(loggedInUser));
      return loggedInUser;
    } catch (error: any) {
      alert(error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
    setUser(null);
    localStorage.removeItem('code_nova_user');
    setIsLoading(false);
  };

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return;
    setIsLoading(true);
    try {
        const updatedUser = await AuthService.updateProfile(user.email, data);
        setUser(updatedUser);
        localStorage.setItem('code_nova_user', JSON.stringify(updatedUser));
    } catch (error: any) {
        alert("Failed to update profile: " + error.message);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
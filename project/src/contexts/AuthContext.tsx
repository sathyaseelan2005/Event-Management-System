import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { storage, generateId } from '../utils/localStorage';
import { adminAPI } from '../services/api';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'organizer' | 'student' | 'admin') => Promise<boolean>;
  register: (userData: Omit<User, 'id'>, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const login = async (email: string, password: string, role: 'organizer' | 'student' | 'admin'): Promise<boolean> => {
    // Admin login logic - use backend API
    if (role === 'admin') {
      try {
        const response = await adminAPI.login(email, password);
        if (response.success) {
          const adminUser: User = {
            id: response.admin.id,
            email: response.admin.email,
            name: response.admin.name,
            role: 'admin',
          };
          setUser(adminUser);
          storage.setCurrentUser(adminUser);
          return true;
        }
        return false;
      } catch (error) {
        console.error('Admin login error:', error);
        return false;
      }
    }
    // Organizer/Student login - keep existing local storage logic
    const users = storage.getUsers();
    const foundUser = users.find(u => u.email === email && u.role === role);
    if (foundUser) {
      setUser(foundUser);
      storage.setCurrentUser(foundUser);
      return true;
    }
    return false;
  };

  const register = async (userData: Omit<User, 'id'>, password: string): Promise<boolean> => {
    const users = storage.getUsers();
    const existingUser = users.find(u => u.email === userData.email);
    
    if (existingUser) {
      return false;
    }
    
    const newUser: User = {
      ...userData,
      id: generateId(),
    };
    
    storage.saveUser(newUser);
    setUser(newUser);
    storage.setCurrentUser(newUser);
    return true;
  };

  const logout = async () => {
    // If admin is logged in, call backend logout
    if (user?.role === 'admin') {
      try {
        await adminAPI.logout();
      } catch (error) {
        console.error('Admin logout error:', error);
      }
    }
    setUser(null);
    storage.setCurrentUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
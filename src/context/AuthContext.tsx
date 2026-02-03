import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/types/library';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, password: string, role?: UserRole) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo (will be replaced with Supabase auth)
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@library.com',
    password: 'admin123',
    role: 'admin',
    membershipDate: new Date('2023-01-01'),
  },
  {
    id: '2',
    name: 'Jane Librarian',
    email: 'librarian@library.com',
    password: 'librarian123',
    role: 'librarian',
    membershipDate: new Date('2023-03-15'),
  },
  {
    id: '3',
    name: 'John Student',
    email: 'student@library.com',
    password: 'student123',
    role: 'student',
    membershipDate: new Date('2024-01-10'),
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const foundUser = mockUsers.find(
      u => u.email === email && u.password === password
    );
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const register = async (
    name: string, 
    email: string, 
    password: string, 
    role: UserRole = 'student'
  ): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Check if email already exists
    if (mockUsers.find(u => u.email === email)) {
      return false;
    }
    
    const newUser: User = {
      id: String(mockUsers.length + 1),
      name,
      email,
      role,
      membershipDate: new Date(),
    };
    
    setUser(newUser);
    return true;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      login, 
      logout, 
      register 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOnboarded, setIsOnboarded] = useState(false);

  useEffect(() => {
    // Check localStorage for existing session
    const storedUser = localStorage.getItem('provenance_user');
    const onboarded = localStorage.getItem('provenance_onboarded');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (onboarded === 'true') {
      setIsOnboarded(true);
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login - in production, this would call an API
    const mockUser = {
      id: 'user_' + Date.now(),
      email,
      name: email.split('@')[0],
      avatar: null,
      createdAt: new Date().toISOString(),
    };
    setUser(mockUser);
    localStorage.setItem('provenance_user', JSON.stringify(mockUser));
    return { success: true, user: mockUser };
  };

  const signup = (email, password, name) => {
    // Mock signup
    const mockUser = {
      id: 'user_' + Date.now(),
      email,
      name: name || email.split('@')[0],
      avatar: null,
      createdAt: new Date().toISOString(),
    };
    setUser(mockUser);
    localStorage.setItem('provenance_user', JSON.stringify(mockUser));
    setIsOnboarded(false);
    localStorage.removeItem('provenance_onboarded');
    return { success: true, user: mockUser };
  };

  const logout = () => {
    setUser(null);
    setIsOnboarded(false);
    localStorage.removeItem('provenance_user');
    localStorage.removeItem('provenance_onboarded');
  };

  const completeOnboarding = (data) => {
    setIsOnboarded(true);
    localStorage.setItem('provenance_onboarded', 'true');
    localStorage.setItem('provenance_onboarding_data', JSON.stringify(data));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      signup, 
      logout, 
      isOnboarded,
      completeOnboarding 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { SessionUser } from '@nexora/types';
import { LoginInput, RegisterTenantInput } from '@nexora/validation';
import { apiRequest } from '../lib/api-client';

interface AuthContextType {
  user: SessionUser | null;
  isLoading: boolean;
  login: (data: LoginInput) => Promise<void>;
  registerTenant: (data: RegisterTenantInput) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const refreshSession = useCallback(async () => {
    try {
      const currentUser = await apiRequest<SessionUser>('/auth/me');
      setUser(currentUser);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const login = async (input: LoginInput) => {
    setIsLoading(true);
    try {
      const res = await apiRequest<{ user: SessionUser; accessToken: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(input),
      });
      setUser(res.user);
      router.push('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  const registerTenant = async (input: RegisterTenantInput) => {
    setIsLoading(true);
    try {
      const res = await apiRequest<{ user: SessionUser; accessToken: string }>('/auth/register-tenant', {
        method: 'POST',
        body: JSON.stringify(input),
      });
      setUser(res.user);
      router.push('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
      setUser(null);
      router.push('/login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        registerTenant,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

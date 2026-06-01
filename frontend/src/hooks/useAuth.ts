// frontend/src/hooks/useAuth.ts
import { useState, useEffect } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
}

/**
 * Custom React hook managing client-side authentication state.
 * Accommodates placeholder login states, token validation checks, and user identity contexts.
 */
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check if a session or token already exists on mount
    const token = localStorage.getItem('auth_token');
    if (token) {
      // Simple mock user population for UI routing/shell presentation
      setUser({
        id: 'usr_default123',
        email: 'user@example.com',
        name: 'Habit Tracker User',
      });
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  /**
   * Mock login function to handle local authentication states.
   */
  const login = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API network latency
      await new Promise((resolve) => setTimeout(resolve, 500));

      localStorage.setItem('auth_token', 'mock_jwt_token_sequence');
      setUser({
        id: 'usr_default123',
        email: email,
        name: 'Habit Tracker User',
      });
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Authentication error:', error);
      throw new Error('Invalid credentials provided.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Discards local storage authentication identifiers and resets state.
   */
  const logout = () => {
    localStorage.removeItem('auth_token');
    setUser(null);
    setIsAuthenticated(false);
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };
};
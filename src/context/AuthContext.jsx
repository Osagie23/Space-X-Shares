import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'spacex_shares_auth';

const DEMO_USERS = [
  {
    id: 'admin-1',
    email: 'admin@spacexshares.com',
    password: 'admin123',
    name: 'Elon Musk (Admin)',
    role: 'admin',
  },
  {
    id: 'user-1',
    email: 'demo@spacexshares.com',
    password: 'demo123',
    name: 'Demo Investor',
    role: 'investor',
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.id) {
          setUser(parsed);
        }
      }
    } catch {
      // Corrupted storage, ignore
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((email, password) => {
    return new Promise((resolve, reject) => {
      // Simulate network delay
      setTimeout(() => {
        const found = DEMO_USERS.find(
          (u) => u.email === email && u.password === password
        );
        if (found) {
          const { password: _, ...safeUser } = found;
          setUser(safeUser);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
          resolve(safeUser);
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 800);
    });
  }, []);

  const signup = useCallback((name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const exists = DEMO_USERS.find((u) => u.email === email);
        if (exists) {
          reject(new Error('Email already registered'));
          return;
        }
        const newUser = {
          id: `user-${Date.now()}`,
          email,
          name,
          role: 'investor',
        };
        setUser(newUser);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
        resolve(newUser);
      }, 800);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAdmin: user?.role === 'admin',
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export { DEMO_USERS };
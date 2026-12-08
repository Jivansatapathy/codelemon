/* Auth context - admin session against the Railway API. */
import React, { createContext, useContext, useEffect, useState } from 'react';
import api, { getToken, setToken } from '../utils/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(getToken()));

  useEffect(() => {
    const signedOut = () => setCurrentUser(null);
    window.addEventListener('auth:expired', signedOut);

    if (getToken()) {
      api.get('/auth/me')
        .then(({ data }) => setCurrentUser({ email: data.email }))
        .catch(signedOut)
        .finally(() => setLoading(false));
    }

    return () => window.removeEventListener('auth:expired', signedOut);
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setToken(data.token);
      setCurrentUser({ email: data.email });
    } catch (err) {
      throw new Error(err.response?.data?.error || err.message);
    }
  };

  const logout = async () => {
    setToken(null);
    setCurrentUser(null);
  };

  const value = { currentUser, isAdmin: Boolean(currentUser), loading, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

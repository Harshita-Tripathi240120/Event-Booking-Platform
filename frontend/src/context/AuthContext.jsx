import React, { createContext, useState, useEffect, useContext } from 'react';
// Make sure to import our new configured api client
import api from '../api/axios';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/api/users/login', { email, password });
    if (data) {
      // On successful login, save the entire user object (including token)
      // to local storage. This is where the interceptor will find it.
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
    }
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/api/users/register', { name, email, password });
    if (data) {
        localStorage.setItem('user', JSON.stringify(data));
        setUser(data);
    }
  };

  const logout = () => {
    // On logout, clear the user from local storage.
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);


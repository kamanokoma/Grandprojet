import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const storedAuth = localStorage.getItem('auth');
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');

    return storedAuth
      ? { ...JSON.parse(storedAuth), accessToken, refreshToken }
      : null;
  });

  const login = (authData) => {
    localStorage.setItem('auth', JSON.stringify(authData));
    setAuth(authData);
    localStorage.setItem('accessToken', authData.accessToken);
    localStorage.setItem('refreshToken', authData.refreshToken);
  };

  const logout = () => {
    localStorage.removeItem('auth');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setAuth(null);
  };

  const value = {
    isAuthenticated: !!auth,
    user: auth?.user,
    token: auth?.accessToken, // Utiliser accessToken
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
import React, { createContext, useContext, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    const token = window.localStorage.getItem("authToken");
    if (token) {
      base44.auth.setToken(token);
      setIsAuthenticated(true);
    }
    setAuthChecked(true);
    setIsLoadingAuth(false);
  }, []);

  const checkUserAuth = () => {
    setAuthChecked(true);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, isLoadingAuth, authChecked, authError, checkUserAuth }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

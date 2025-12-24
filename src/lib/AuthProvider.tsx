import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getProfile, login as apiLogin, verify as apiVerify, clearToken, getToken } from "./auth";
import { useLanguage } from "./LanguageProvider";
import { Language } from "./translations";
import type { ProfilePicture } from "./profile";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
  language?: string;
  created_at?: string;
  xp?: string;
  profilePicture?: ProfilePicture;
};

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  login: (email: string, password: string) => Promise<any>;
  verify: (tempId: string, otp: string) => Promise<any>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { setLanguage } = useLanguage();

  const refreshProfile = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProfile();
      setUser(data as User);
      // Sync user's language preference from profile
      if (data.language && ["en", "ru", "uz"].includes(data.language)) {
        setLanguage(data.language as Language);
      }
    } catch (err) {
      // invalid token or other error -> clear token
      clearToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // on mount, if token exists try to load profile
    const token = getToken();
    if (token) {
      refreshProfile();
    } else {
      setLoading(false);
    }
  }, [refreshProfile]);

  async function login(email: string, password: string) {
    const resp = await apiLogin(email, password);
    // if login sets token, fetch profile
    await refreshProfile();
    return resp;
  }

  async function verify(tempId: string, otp: string) {
    const resp = await apiVerify(tempId, otp);
    // if verify sets token, fetch profile
    await refreshProfile();
    return resp;
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, refreshProfile, login, verify, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

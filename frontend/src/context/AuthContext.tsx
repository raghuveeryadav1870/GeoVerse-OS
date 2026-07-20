import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import * as authService from "../services/auth.service";

interface AuthContextType {
  token: string | null;
  userEmail: string | null;
  login: (email: string, password: string, remember?: boolean) => Promise<void>;
  register: (email: string, password: string, remember?: boolean) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("gv_token") ?? sessionStorage.getItem("gv_token"));
  const [userEmail, setUserEmail] = useState<string | null>(() => localStorage.getItem("gv_user_email") ?? sessionStorage.getItem("gv_user_email"));

  function persistSession(nextToken: string, email: string, remember = true) {
    const primary = remember ? localStorage : sessionStorage;
    const secondary = remember ? sessionStorage : localStorage;

    secondary.removeItem("gv_token");
    secondary.removeItem("gv_user_email");
    primary.setItem("gv_token", nextToken);
    primary.setItem("gv_user_email", email);
  }

  async function login(email: string, password: string, remember = true) {
    const res = await authService.login(email, password);
    setToken(res.access_token);
    setUserEmail(email);
    persistSession(res.access_token, email, remember);
  }

  async function register(email: string, password: string, remember = true) {
    await authService.register(email, password);
    await login(email, password, remember);
  }

  function logout() {
    setToken(null);
    setUserEmail(null);
    localStorage.removeItem("gv_token");
    localStorage.removeItem("gv_user_email");
    sessionStorage.removeItem("gv_token");
    sessionStorage.removeItem("gv_user_email");
  }

  return (
    <AuthContext.Provider value={{ token, userEmail, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

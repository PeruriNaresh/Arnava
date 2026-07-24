import { useEffect, useState, useCallback } from "react";
import { recordLogin } from "@/lib/login-history";

const KEY = "velora.auth.v1";
const PENDING = "velora.auth.pending";

export interface AuthUser {
  mobile: string;
  name?: string;
  email?: string;
  createdAt: number;
}

function read(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function write(u: AuthUser | null) {
  if (typeof window === "undefined") return;
  if (u) window.localStorage.setItem(KEY, JSON.stringify(u));
  else window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("velora:auth"));
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setUser(read());
    setReady(true);
    const h = () => setUser(read());
    window.addEventListener("velora:auth", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("velora:auth", h);
      window.removeEventListener("storage", h);
    };
  }, []);

  /** Generates and stores a demo OTP; returns it so caller can display in a toast. */
  const requestOtp = useCallback((mobile: string) => {
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    sessionStorage.setItem(PENDING, JSON.stringify({ mobile, otp }));
    return otp;
  }, []);

  const verifyOtp = useCallback((code: string) => {
    const raw = sessionStorage.getItem(PENDING);
    if (!raw) return false;
    const { mobile, otp } = JSON.parse(raw) as { mobile: string; otp: string };
    if (code !== otp) return false;
    const existing = read();
    const isReturning = existing?.mobile === mobile;
    const u: AuthUser = isReturning ? existing : { mobile, createdAt: Date.now() };
    write(u);
    recordLogin(mobile, isReturning ? "signin" : "signup");
    sessionStorage.removeItem(PENDING);
    return true;
  }, []);

  const updateProfile = useCallback((patch: Partial<AuthUser>) => {
    const cur = read();
    if (!cur) return;
    write({ ...cur, ...patch });
  }, []);

  const signOut = useCallback(() => write(null), []);

  return { user, ready, isAuthenticated: !!user, requestOtp, verifyOtp, updateProfile, signOut };
}
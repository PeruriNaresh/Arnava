import { useEffect, useState } from "react";

export interface LoginEvent {
  id: string;
  mobile: string;
  event: "signin" | "signup";
  timestamp: number;
  userAgent?: string;
}

const KEY = "velora.login-history.v1";

function read(): LoginEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as LoginEvent[]) : [];
  } catch {
    return [];
  }
}

function write(items: LoginEvent[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("velora:login-history"));
}

export function recordLogin(mobile: string, event: "signin" | "signup") {
  const entry: LoginEvent = {
    id: `LG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    mobile,
    event,
    timestamp: Date.now(),
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : undefined,
  };
  const cur = read();
  write([entry, ...cur].slice(0, 500));
}

export function useLoginHistory() {
  const [history, setHistory] = useState<LoginEvent[]>([]);
  useEffect(() => {
    setHistory(read());
    const h = () => setHistory(read());
    window.addEventListener("velora:login-history", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("velora:login-history", h);
      window.removeEventListener("storage", h);
    };
  }, []);
  return {
    history,
    clear: () => write([]),
  };
}
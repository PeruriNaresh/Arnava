import { useCallback, useEffect, useState } from "react";

const KEY = "velora.client.auth.v1";

export interface ClientUser {
  email: string;
  name: string;
  role: "owner" | "manager" | "staff";
  loggedInAt: number;
}

const ACCOUNTS: { email: string; password: string; name: string; role: ClientUser["role"] }[] = [
  { email: "admin@velora.in", password: "velora@2026", name: "Ananya Rao", role: "owner" },
  { email: "manager@velora.in", password: "velora@2026", name: "Rahul Verma", role: "manager" },
];

function read(): ClientUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ClientUser) : null;
  } catch { return null; }
}

function write(u: ClientUser | null) {
  if (u) window.localStorage.setItem(KEY, JSON.stringify(u));
  else window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("velora:client-auth"));
}

export function useClientAuth() {
  const [user, setUser] = useState<ClientUser | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setUser(read());
    setReady(true);
    const h = () => setUser(read());
    window.addEventListener("velora:client-auth", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("velora:client-auth", h);
      window.removeEventListener("storage", h);
    };
  }, []);

  const signIn = useCallback((email: string, password: string) => {
    const acc = ACCOUNTS.find((a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password);
    if (!acc) return false;
    write({ email: acc.email, name: acc.name, role: acc.role, loggedInAt: Date.now() });
    return true;
  }, []);
  const signOut = useCallback(() => write(null), []);

  return { user, ready, isAuthenticated: !!user, signIn, signOut, accounts: ACCOUNTS };
}
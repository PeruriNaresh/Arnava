import { useEffect, useState } from "react";

export type NoteExpense = { id: string; label: string; amount: number };

export type BookingNote = {
  id: string;
  bookingId: string;
  title: string;
  content: string;
  timings: string;
  expenses: NoteExpense[];
  createdAt: number;
  updatedAt: number;
};

const KEY = "velora.notes.v1";

function read(): BookingNote[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as BookingNote[]) : [];
  } catch {
    return [];
  }
}

function write(list: BookingNote[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("velora:notes"));
}

function uid() {
  return `N-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function useNotes() {
  const [notes, setNotes] = useState<BookingNote[]>([]);
  useEffect(() => {
    setNotes(read());
    const h = () => setNotes(read());
    window.addEventListener("velora:notes", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("velora:notes", h);
      window.removeEventListener("storage", h);
    };
  }, []);

  return {
    notes,
    add: (bookingId: string, title = "Quick note") => {
      const now = Date.now();
      const created: BookingNote = {
        id: uid(),
        bookingId,
        title,
        content: "",
        timings: "",
        expenses: [],
        createdAt: now,
        updatedAt: now,
      };
      write([created, ...read()]);
      return created;
    },
    update: (id: string, patch: Partial<BookingNote>) => {
      write(read().map((n) => (n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n)));
    },
    remove: (id: string) => write(read().filter((n) => n.id !== id)),
    addExpense: (id: string, label: string, amount: number) => {
      write(
        read().map((n) =>
          n.id === id
            ? {
                ...n,
                expenses: [...n.expenses, { id: uid(), label, amount }],
                updatedAt: Date.now(),
              }
            : n,
        ),
      );
    },
    removeExpense: (noteId: string, expenseId: string) => {
      write(
        read().map((n) =>
          n.id === noteId
            ? { ...n, expenses: n.expenses.filter((e) => e.id !== expenseId), updatedAt: Date.now() }
            : n,
        ),
      );
    },
  };
}
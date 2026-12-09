"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { initialNotifications } from "./notifications.data";
import type { Notification } from "./notifications.types";

interface NotificationsState {
  items: Notification[];
  toggleRead: (id: string) => void;
  dismiss: (id: string) => void;
}

const NotificationsContext = createContext<NotificationsState | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(initialNotifications);
  const toggleRead = useCallback((id: string) => {
    setItems(current => current.map(item => item.id === id ? { ...item, isRead: !item.isRead } : item));
  }, []);
  const dismiss = useCallback((id: string) => {
    setItems(current => current.filter(item => item.id !== id));
  }, []);
  const value = useMemo(() => ({ items, toggleRead, dismiss }), [items, toggleRead, dismiss]);
  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const value = useContext(NotificationsContext);
  if (!value) throw new Error("NotificationsProvider is required");
  return value;
}

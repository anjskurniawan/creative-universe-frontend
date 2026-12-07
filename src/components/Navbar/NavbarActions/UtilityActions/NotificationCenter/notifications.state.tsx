"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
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
  function toggleRead(id: string) {
    setItems(current => current.map(item => item.id === id ? { ...item, isRead: !item.isRead } : item));
  }
  function dismiss(id: string) {
    setItems(current => current.filter(item => item.id !== id));
  }
  return (
    <NotificationsContext.Provider value={{ items, toggleRead, dismiss }}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const value = useContext(NotificationsContext);
  if (!value) throw new Error("NotificationsProvider is required");
  return value;
}

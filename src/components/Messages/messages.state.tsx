"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { initialConversations } from "./messages.data";
import type { Conversation } from "./messages.types";

interface MessagesState {
  conversations: Conversation[];
  markRead: (id: string) => void;
}

const MessagesContext = createContext<MessagesState | null>(null);

export function MessagesProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState(initialConversations);
  function markRead(id: string) {
    setConversations(current => current.map(item =>
      item.id === id && !item.isRead ? { ...item, isRead: true } : item
    ));
  }
  return (
    <MessagesContext.Provider value={{ conversations, markRead }}>
      {children}
    </MessagesContext.Provider>
  );
}

export function useMessages() {
  const value = useContext(MessagesContext);
  if (!value) throw new Error("MessagesProvider is required");
  return value;
}

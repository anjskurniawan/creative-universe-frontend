"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { initialConversations, getThreadMessages } from "./messages.data";
import type { Conversation, ThreadMessage } from "./messages.types";

interface MessagesState {
  conversations: Conversation[];
  archivedConversations: Conversation[];
  togglePin: (id: string) => void;
  setArchived: (id: string, archived: boolean) => void;
  deleteConversation: (id: string) => void;
  markRead: (id: string) => void;
  sendMessage: (id: string, text: string) => void;
}

const MessagesContext = createContext<MessagesState | null>(null);

export function MessagesProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState(initialConversations);
  function togglePin(id: string) {
    setConversations(current => current.map(item =>
      item.id === id && !item.isArchived ? { ...item, isPinned: !item.isPinned } : item
    ));
  }

  function setArchived(id: string, archived: boolean) {
    setConversations(current => current.map(item =>
      item.id === id ? { ...item, isArchived: archived, isPinned: false } : item
    ));
  }

  function deleteConversation(id: string) {
    setConversations(current => current.filter(item => item.id !== id));
  }

  function markRead(id: string) {
    setConversations(current => current.map(item =>
      item.id === id && !item.isRead ? { ...item, isRead: true } : item
    ));
  }
  function sendMessage(id: string, text: string) {
    const value = text.trim();
    if (!value) return;
    const message: ThreadMessage = {
      id: crypto.randomUUID(), sender: "You", text: value, time: "Just now", isOwn: true,
    };
    setConversations(current => current.map(item => item.id === id ? {
      ...item, messages: [...getThreadMessages(item), message], preview: value, time: "Now", isRead: true,
    } : item));
  }
  return (
    <MessagesContext.Provider value={{
      conversations: conversations.filter(item => !item.isArchived),
      archivedConversations: conversations.filter(item => item.isArchived),
      markRead, sendMessage, togglePin, setArchived, deleteConversation,
    }}>
      {children}
    </MessagesContext.Provider>
  );
}

export function useMessages() {
  const value = useContext(MessagesContext);
  if (!value) throw new Error("MessagesProvider is required");
  return value;
}

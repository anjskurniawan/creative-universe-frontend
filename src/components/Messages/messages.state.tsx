"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { initialConversations, getThreadMessages, createDirectDraft, defaultAvatarSrc, messagePeople } from "./messages.data";
import type { Conversation, MessageAttachment, MessagePerson, ThreadMessage } from "./messages.types";

interface MessagesState {
  conversations: Conversation[];
  archivedConversations: Conversation[];
  togglePin: (id: string) => void;
  setArchived: (id: string, archived: boolean) => void;
  deleteConversation: (id: string) => void;
  createDirectConversation: (person: MessagePerson, text: string, attachments?: MessageAttachment[]) => void;
  createGroupConversation: (name: string, memberIds: string[]) => string | null;
  markRead: (id: string) => void;
  sendMessage: (id: string, text: string, attachments?: MessageAttachment[]) => void;
}

const MessagesContext = createContext<MessagesState | null>(null);

function getMessagePreview(text: string, attachments: MessageAttachment[]) {
  if (text) return text;
  if (attachments.length === 1) return attachments[0].file.name;
  return `${attachments.length} attachments`;
}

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

  function createDirectConversation(person: MessagePerson, text: string, attachments: MessageAttachment[] = []) {
    const value = text.trim();
    if (!value && attachments.length === 0) return;
    const message: ThreadMessage = {
      id: crypto.randomUUID(), sender: "You", text: value, time: "Just now", sentAt: new Date().toISOString(), isOwn: true,
      attachments: [...attachments],
    };
    setConversations(current => {
      const existing = current.find(item => item.id === person.id && !item.isGroup);
      const conversation = existing ?? createDirectDraft(person);
      const updated = {
        ...conversation,
        messages: [...getThreadMessages(conversation), message],
        preview: getMessagePreview(value, attachments),
        time: "Now",
        isRead: true,
      };
      return [updated, ...current.filter(item => item.id !== person.id)];
    });
  }

  function createGroupConversation(name: string, memberIds: string[]) {
    const groupName = name.trim();
    const validMembers = [...new Set(memberIds)].filter(id => messagePeople.some(person => person.id === id));
    if (!groupName || validMembers.length < 2) return null;
    const id = `group-${crypto.randomUUID()}`;
    const conversation: Conversation = {
      id,
      name: groupName,
      avatarSrc: defaultAvatarSrc,
      isGroup: true,
      memberIds: validMembers,
      preview: "Group created",
      body: "",
      time: "Now",
      isRead: true,
      messages: [],
    };
    setConversations(current => [conversation, ...current]);
    return id;
  }

  function markRead(id: string) {
    setConversations(current => current.map(item =>
      item.id === id && !item.isRead ? { ...item, isRead: true } : item
    ));
  }
  function sendMessage(id: string, text: string, attachments: MessageAttachment[] = []) {
    const value = text.trim();
    if (!value && attachments.length === 0) return;
    const message: ThreadMessage = {
      id: crypto.randomUUID(), sender: "You", text: value, time: "Just now", sentAt: new Date().toISOString(), isOwn: true,
      attachments: [...attachments],
    };
    setConversations(current => current.map(item => item.id === id ? {
      ...item, messages: [...getThreadMessages(item), message], preview: getMessagePreview(value, attachments), time: "Now", isRead: true,
    } : item));
  }
  return (
    <MessagesContext.Provider value={{
      conversations: conversations.filter(item => !item.isArchived),
      archivedConversations: conversations.filter(item => item.isArchived),
      markRead, sendMessage, togglePin, setArchived, deleteConversation,
      createDirectConversation, createGroupConversation,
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

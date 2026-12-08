export interface ChatAttachment {
  id: string;
  name: string;
  mimeType: string;
  src?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "pending" | "streaming" | "stopped";
  text: string;
  attachments?: ChatAttachment[];
  contexts?: string[];
  feedback?: "up" | "down" | null;
}

export interface Conversation {
  id: string;
  title: string;
  isPinned?: boolean;
  updatedAt: number;
  messages: ChatMessage[];
}

export type ConversationAction = "rename" | "pin" | "delete";

export type CreaAIView = "chat" | "projects" | "explore" | "settings";

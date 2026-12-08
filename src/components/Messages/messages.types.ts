export interface ThreadMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isOwn: boolean;
}

export interface Conversation {
  id: string;
  name: string;
  avatarSrc: string;
  preview: string;
  body: string;
  time: string;
  isRead: boolean;
  isGroup?: boolean;
  isPinned?: boolean;
  messages?: ThreadMessage[];
}

import type { Conversation, ThreadMessage } from "./messages.types";

export const initialConversations: Conversation[] = [
  {
    id: "creative-team",
    isGroup: true,
    isPinned: true,
    name: "Creative Team",
    avatarSrc: "/messages/avatar-team.svg",
    preview: "Can you share the updated design files?",
    body: "Hi! Can you share the updated design files? We would like to review the latest version before the next team meeting.",
    time: "5m",
    isRead: false,
  },
  {
    id: "alex",
    isPinned: true,
    name: "Alex Morgan",
    avatarSrc: "/messages/avatar-alex.svg",
    preview: "The latest feedback is ready for review.",
    body: "The latest feedback is ready for review. Let me know what you think about the new direction.",
    time: "1h",
    isRead: false,
  },
  {
    id: "jordan",
    name: "Jordan Lee",
    avatarSrc: "/messages/avatar-jordan.svg",
    preview: "Thanks for the update!",
    body: "Thanks for the update! Everything looks good on my end.",
    time: "1d",
    isRead: true,
  },
  {
    id: "sam",
    name: "Sam Rivera",
    avatarSrc: "/messages/avatar-sam.svg",
    preview: "I have uploaded the final assets.",
    body: "I have uploaded the final assets to the shared project folder.",
    time: "2d",
    isRead: true,
  },
  {
    id: "taylor",
    name: "Taylor Kim",
    avatarSrc: "/messages/avatar-taylor.svg",
    preview: "See you at the next review.",
    body: "See you at the next review. I will bring the updated concepts.",
    time: "3d",
    isRead: true,
  },
  {
    id: "morgan",
    name: "Morgan Ellis",
    avatarSrc: "/messages/avatar-morgan.svg",
    preview: "The project brief is ready.",
    body: "The project brief is ready for your review.",
    time: "4d",
    isRead: true,
  },
];

export function getThreadMessages(conversation: Conversation): ThreadMessage[] {
  if (conversation.messages) return conversation.messages;
  const initial: ThreadMessage = {
    id: `${conversation.id}-initial`,
    sender: conversation.isGroup ? "Alex Morgan" : conversation.name,
    text: conversation.body, time: conversation.time, isOwn: false,
  };
  return conversation.id === "creative-team" ? [
    { id: "team-1", sender: "Alex Morgan", text: "Morning! The campaign review is scheduled for tomorrow.", time: "10:15", isOwn: false },
    { id: "team-2", sender: "You", text: "Sounds good. I'm finishing the visual direction and preparing the assets.", time: "10:18", isOwn: true },
    initial,
  ] : [initial];
}

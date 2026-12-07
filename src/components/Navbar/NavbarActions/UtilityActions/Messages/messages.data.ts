import type { Conversation } from "./messages.types";

export const initialConversations: Conversation[] = [
  {
    id: "creative-team",
    name: "Creative Team",
    avatarSrc: "/messages/avatar-team.svg",
    preview: "Can you share the updated design files?",
    body: "Hi! Can you share the updated design files? We would like to review the latest version before the next team meeting.",
    time: "5m",
    isRead: false,
  },
  {
    id: "alex",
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
];

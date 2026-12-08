import type { Conversation, MessagePerson, ThreadMessage } from "./messages.types";

// Default avatar image used in the official React Spectrum Avatar example.
export const defaultAvatarSrc = "https://i.imgur.com/kJOwAdv.png";

export const initialConversations: Conversation[] = [
  {
    id: "creative-team",
    isGroup: true,
    isPinned: true,
    name: "Creative Team",
    avatarSrc: defaultAvatarSrc,
    preview: "Can you share the updated design files?",
    body: "Hi! Can you share the updated design files? We would like to review the latest version before the next team meeting.",
    time: "5m",
    isRead: false,
  },
  {
    id: "alex",
    isPinned: true,
    name: "Alex Morgan",
    avatarSrc: defaultAvatarSrc,
    preview: "The latest feedback is ready for review.",
    body: "The latest feedback is ready for review. Let me know what you think about the new direction.",
    time: "1h",
    isRead: false,
  },
  {
    id: "jordan",
    name: "Jordan Lee",
    avatarSrc: defaultAvatarSrc,
    preview: "Thanks for the update!",
    body: "Thanks for the update! Everything looks good on my end.",
    time: "1d",
    isRead: true,
  },
  {
    id: "sam",
    name: "Sam Rivera",
    avatarSrc: defaultAvatarSrc,
    preview: "I have uploaded the final assets.",
    body: "I have uploaded the final assets to the shared project folder.",
    time: "2d",
    isRead: true,
  },
  {
    id: "taylor",
    name: "Taylor Kim",
    avatarSrc: defaultAvatarSrc,
    preview: "See you at the next review.",
    body: "See you at the next review. I will bring the updated concepts.",
    time: "3d",
    isRead: true,
  },
  {
    id: "morgan",
    name: "Morgan Ellis",
    avatarSrc: defaultAvatarSrc,
    preview: "The project brief is ready.",
    body: "The project brief is ready for your review.",
    time: "4d",
    isRead: true,
  },
  {
    id: "casey",
    name: "Casey Brooks",
    avatarSrc: defaultAvatarSrc,
    preview: "Could you check the revised layout?",
    body: "Could you check the revised layout before we share it with the team?",
    time: "5d",
    isRead: false,
  },
  {
    id: "brand-team",
    name: "Brand Team",
    avatarSrc: defaultAvatarSrc,
    preview: "The brand guidelines have been updated.",
    body: "The brand guidelines have been updated. Please use the latest version for the campaign.",
    time: "5d",
    isRead: true,
    isGroup: true,
  },
  {
    id: "riley",
    name: "Riley Chen",
    avatarSrc: defaultAvatarSrc,
    preview: "I'll send the source files shortly.",
    body: "I'll send the source files shortly. The final export is already in the project folder.",
    time: "6d",
    isRead: true,
  },
  {
    id: "avery",
    name: "Avery Patel",
    avatarSrc: defaultAvatarSrc,
    preview: "Ready for the next round of feedback.",
    body: "Ready for the next round of feedback. Please let me know which concept you prefer.",
    time: "6d",
    isRead: false,
  },
  {
    id: "production-team",
    name: "Production Team",
    avatarSrc: defaultAvatarSrc,
    preview: "The production schedule is confirmed.",
    body: "The production schedule is confirmed. Please review your assigned deliverables.",
    time: "1w",
    isRead: false,
    isGroup: true,
  },
  {
    id: "jamie",
    name: "Jamie Park",
    avatarSrc: defaultAvatarSrc,
    preview: "Please review the new references.",
    body: "Please review the new references in the moodboard when you have a moment.",
    time: "1w",
    isRead: true,
  },
  {
    id: "drew",
    name: "Drew Wilson",
    avatarSrc: defaultAvatarSrc,
    preview: "The presentation is ready.",
    body: "The presentation is ready for tomorrow's internal review.",
    time: "1w",
    isRead: false,
  },
  {
    id: "content-team",
    name: "Content Team",
    avatarSrc: defaultAvatarSrc,
    preview: "Copy revisions are complete.",
    body: "Copy revisions are complete. The updated copy is ready for design.",
    time: "2w",
    isRead: false,
    isGroup: true,
  },
  {
    id: "quinn",
    name: "Quinn Adams",
    avatarSrc: defaultAvatarSrc,
    preview: "Thanks for sharing the concept.",
    body: "Thanks for sharing the concept. I'll review it with the stakeholders.",
    time: "2w",
    isRead: true,
  },
  {
    id: "robin",
    name: "Robin Miller",
    avatarSrc: defaultAvatarSrc,
    preview: "Let me know if you need anything else.",
    body: "Let me know if you need anything else for the final delivery.",
    time: "2w",
    isRead: true,
  },
];

const personRoles: Record<string, string> = {
  alex: "Creative Designer",
  jordan: "Creative Leader",
  sam: "Graphic Designer",
  taylor: "Motion Designer",
  morgan: "Creative Designer",
  casey: "UI Designer",
  riley: "Photographer",
  avery: "Brand Designer",
  jamie: "Creative Designer",
  drew: "Art Director",
  quinn: "Content Specialist",
  robin: "Project Coordinator",
};

export const messagePeople: MessagePerson[] = [
  ...initialConversations.filter(item => !item.isGroup).map(item => ({
    id: item.id,
    name: item.name,
    avatarSrc: item.avatarSrc,
    role: personRoles[item.id] ?? "Creative Team",
  })),
  { id: "cameron", name: "Cameron Reed", role: "Graphic Designer", avatarSrc: defaultAvatarSrc },
  { id: "skyler", name: "Skyler Bennett", role: "Video Editor", avatarSrc: defaultAvatarSrc },
  { id: "blake", name: "Blake Foster", role: "Creative Designer", avatarSrc: defaultAvatarSrc },
];

export function createDirectDraft(person: MessagePerson): Conversation {
  return {
    id: person.id,
    name: person.name,
    avatarSrc: person.avatarSrc,
    preview: "",
    body: "",
    time: "",
    isRead: true,
    messages: [],
  };
}

// Fixed timestamps for the prototype fixtures, consistent with their sample ages.
const fixtureDates: Record<string, string> = {
  "5m": "2026-12-08T21:18:00+07:00",
  "1h": "2026-12-08T20:23:00+07:00",
  "1d": "2026-12-07T12:00:00+07:00",
  "2d": "2026-12-06T12:00:00+07:00",
  "3d": "2026-12-05T12:00:00+07:00",
  "4d": "2026-12-04T12:00:00+07:00",
  "5d": "2026-12-03T12:00:00+07:00",
  "6d": "2026-12-02T12:00:00+07:00",
  "1w": "2026-12-01T12:00:00+07:00",
  "2w": "2026-11-24T12:00:00+07:00",
};

export function getThreadMessages(conversation: Conversation): ThreadMessage[] {
  if (conversation.messages) return conversation.messages;
  const initial: ThreadMessage = {
    id: `${conversation.id}-initial`,
    sender: conversation.isGroup ? "Alex Morgan" : conversation.name,
    text: conversation.body, time: conversation.time, sentAt: fixtureDates[conversation.time] ?? fixtureDates["5m"], isOwn: false,
  };
  return conversation.id === "creative-team" ? [
    { id: "team-1", sender: "Alex Morgan", text: "Morning! The campaign review is scheduled for tomorrow.", time: "10:15", sentAt: "2026-12-07T10:15:00+07:00", isOwn: false },
    { id: "team-2", sender: "You", text: "Sounds good. I'm finishing the visual direction and preparing the assets.", time: "10:18", sentAt: "2026-12-07T10:18:00+07:00", isOwn: true },
    initial,
  ] : [initial];
}

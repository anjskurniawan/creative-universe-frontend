import type { Notification } from "./notifications.types";

export const initialNotifications: Notification[] = [
  {
    id: "1",
    name: "Creative Team",
    message: "assigned you a new task.",
    time: "5 minutes ago",
    image: "/notifications/avatar-team.svg",
    imageType: "avatar",
    group: "Today",
    isRead: false,
  },
  {
    id: "2",
    name: "Alex Morgan",
    message: "saved your project.",
    time: "4 days ago",
    image: "/notifications/project-4.svg",
    imageType: "thumbnail",
    group: "Earlier",
    isRead: false,
    project: {
      title: "Product Design",
      images: [1, 2, 3, 4].map(n => `/notifications/project-${n}.svg`),
      href: "/navbar",
    },
  },
  {
    id: "3",
    name: "Jordan Lee",
    message: "followed your work.",
    time: "1 month ago",
    image: "/notifications/avatar-jordan.svg",
    imageType: "avatar",
    group: "Earlier",
    isRead: true,
  },
];

import type { Notification } from "./notifications.types";

export const initialNotifications: Notification[] = [
  {
    id: "1",
    name: "Creative Team",
    message: "assigned you a new task.",
    time: "5 minutes ago",
    image: "/notifications/avatar-team.svg",
    mobileReference: {
      avatar: "https://mockmind-api.uifaces.co/content/human/219.jpg",
    },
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
    mobileReference: {
      name: "Anjas",
      projectTitle: "Kurniawan",
      stackImages: [
        "https://mir-s3-cdn-cf.behance.net/projects/202/830737257340581.Y3JvcCw5Njk2LDc1ODQsMCww.jpg",
        "https://mir-s3-cdn-cf.behance.net/projects/202/13e972244839095.Y3JvcCwyNzYxLDIxNjAsNzk5LDA.png",
        "https://mir-s3-cdn-cf.behance.net/projects/202/4488e1226173143.Y3JvcCwxMzgwLDEwODAsNTgxLDA.png",
        "https://mir-s3-cdn-cf.behance.net/projects/202/87416b223856419.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png",
      ],
      avatar: "https://pps.services.adobe.com/api/profile/34F4820169F3A2B90A495FC2@AdobeID/image/8848d94c-e10e-4f8d-b827-492a0552eecc/138",
      serviceIcon: "https://prod.adobeccstatic.com/unc/assets/behance_icon@2x-2UlR8o4.png",
    },
    imageType: "thumbnail",
    group: "Earlier",
    isRead: false,
    project: {
      title: "Product Design",
      images: [1, 2, 3, 4].map(n => `/notifications/project-${n}.svg`),
    },
  },
  {
    id: "3",
    name: "Jordan Lee",
    message: "followed your work.",
    time: "1 month ago",
    image: "/notifications/avatar-jordan.svg",
    // Temporary visual comparison only; keep the original prototype asset as fallback.
    mobileReference: {
      name: "Bagus Chalid A Rahman",
      message: "followed your work",
      avatar: "https://pps.services.adobe.com/api/profile/CA47514E4FBE2C110A490D45@AdobeID/image/e88380e5-3499-4d14-8c3d-0dfc2b7d7d5b/138",
      serviceIcon: "https://prod.adobeccstatic.com/unc/assets/behance_icon@2x-2UlR8o4.png",
    },
    imageType: "avatar",
    group: "Earlier",
    isRead: true,
  },
];

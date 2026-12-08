export interface ProjectPreview {
  title: string;
  images: string[];
  href?: string;
}

export interface Notification {
  id: string;
  name: string;
  message: string;
  time: string;
  image: string;
  imageType: "avatar" | "thumbnail";
  group: "Today" | "Earlier";
  isRead: boolean;
  project?: ProjectPreview;
}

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
  /** Temporary reference assets for mobile preview comparison only. */
  mobileReference?: {avatar: string; serviceIcon?: string; stackImages?: string[]; projectTitle?: string; name?: string; message?: string};
}

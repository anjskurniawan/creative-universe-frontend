import type { ReactNode } from "react";
import styles from "./ListItemAvatar.module.css";

interface ListItemAvatarProps {
  src?: string;
  fallbackSrc?: string;
  children?: ReactNode;
  as?: "span" | "div";
}

/** Compact leading artwork; custom artwork and overlays remain feature-owned. */
export default function ListItemAvatar({ src, fallbackSrc, children, as: Container = "span" }: ListItemAvatarProps) {
  return (
    <Container className={`avatar ${styles.avatar}`}>
      <Container className={`image-container ${styles.imageContainer}`}>
        {src && (
          // Keep the compact reference bitmap and its measured dimensions.
          // eslint-disable-next-line @next/next/no-img-element
          <img className={`avatar-icon ${styles.bitmap}`} src={src} alt="" width={40} height={40}
            onError={event => {
              if (fallbackSrc && event.currentTarget.getAttribute("src") !== fallbackSrc) {
                event.currentTarget.src = fallbackSrc;
              }
            }} />
        )}
        {children}
      </Container>
    </Container>
  );
}

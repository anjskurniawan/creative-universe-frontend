import type { CarouselApp } from "../showcase.types";
import styles from "./AnimatedCardCarousel.module.css";

export function CarouselAnnouncement({ app, running }: { app: CarouselApp; running: boolean }) {
  return (
    <span
      className={styles.srOnly}
      aria-live={running ? "off" : "polite"}
      aria-atomic="true"
    >
      {app.profile
        ? `${app.profile.label ?? "Profile showcase"}: ${app.profile.name}. ${app.profile.role}.`
        : `${app.name}. ${app.audience}. Sub-app preview.`}
    </span>
  );
}

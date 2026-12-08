import type { CarouselEntry } from "./carousel.types";
import styles from "./AnimatedCardCarousel.module.css";

export function CarouselAnnouncement({ app, running }: { app: CarouselEntry; running: boolean }) {
  return (
    <span
      className={styles.srOnly}
      aria-live={running ? "off" : "polite"}
      aria-atomic="true"
    >
      {`${app.name}. ${app.description}`}
    </span>
  );
}

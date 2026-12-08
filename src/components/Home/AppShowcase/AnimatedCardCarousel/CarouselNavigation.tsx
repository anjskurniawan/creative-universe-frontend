import { Button as AriaButton } from "react-aria-components";
import type { CarouselApp } from "../showcase.types";
import type { CarouselLayout } from "./carousel.types";
import styles from "./AnimatedCardCarousel.module.css";

interface CarouselNavigationProps {
  apps: readonly CarouselApp[];
  layout: CarouselLayout;
  selected: number;
  navigate: (direction: number) => void;
}

export function CarouselNavigation({ apps, layout, selected, navigate }: CarouselNavigationProps) {
  if (apps.length < 2) return null;
  return (
    <div className={styles.navigation}>
      <AriaButton
        className={styles.navigationButton}
        aria-label="Previous application"
        isDisabled={
          layout === "stack" &&
          !apps.slice(0, selected).some((item) => !item.isDisabled)
        }
        onPress={() => navigate(-1)}
      >
        <span aria-hidden="true">‹</span>
      </AriaButton>
      <AriaButton
        className={styles.navigationButton}
        aria-label="Next application"
        isDisabled={
          layout === "stack" &&
          !apps.slice(selected + 1).some((item) => !item.isDisabled)
        }
        onPress={() => navigate(1)}
      >
        <span aria-hidden="true">›</span>
      </AriaButton>
    </div>
  );
}

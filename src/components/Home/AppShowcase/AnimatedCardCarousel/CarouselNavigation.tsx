import { Button as AriaButton } from "react-aria-components";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { CarouselEntry } from "./carousel.types";
import type { CarouselLayout } from "./carousel.types";
import styles from "./AnimatedCardCarousel.module.css";

const navigationColors = style({ backgroundColor: { default: "base", ":hover": "gray-100", ":active": "gray-200" }, color: "gray-900", borderColor: "gray-300", outlineColor: "accent-900" });

interface CarouselNavigationProps {
  apps: readonly CarouselEntry[];
  layout: CarouselLayout;
  selected: number;
  navigate: (direction: number) => void;
}

export function CarouselNavigation({ apps, layout, selected, navigate }: CarouselNavigationProps) {
  if (apps.length < 2) return null;
  return (
    <div className={styles.navigation}>
      <AriaButton
        className={`${styles.navigationButton} ${navigationColors}`}
        aria-label="Previous card"
        isDisabled={
          layout === "stack" &&
          !apps.slice(0, selected).some((item) => !item.isDisabled)
        }
        onPress={() => navigate(-1)}
      >
        <span aria-hidden="true">‹</span>
      </AriaButton>
      <AriaButton
        className={`${styles.navigationButton} ${navigationColors}`}
        aria-label="Next card"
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

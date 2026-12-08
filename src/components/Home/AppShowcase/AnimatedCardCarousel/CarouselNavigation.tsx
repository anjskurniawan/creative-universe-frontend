import { Button as AriaButton } from "react-aria-components";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { CarouselEntry } from "./carousel.types";
import type { CarouselLayout } from "./carousel.types";
import { getNavigationTarget } from "./carousel.utils";
import styles from "./AnimatedCardCarousel.module.css";

const navigationVisuals = style<{ isHovered: boolean; isPressed: boolean; isDisabled: boolean }>({
  backgroundColor: { default: "base", isHovered: "gray-100", isPressed: "gray-200", isDisabled: "gray-100" },
  color: { default: "neutral", isDisabled: "disabled", forcedColors: { default: "ButtonText", isDisabled: "GrayText" } },
  "--iconPrimary": { type: "fill", value: "currentColor" },
  outlineColor: { default: "focus-ring", forcedColors: "Highlight" },
  borderRadius: "full",
});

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
        className={(state) => `${styles.navigationButton} ${navigationVisuals(state)}`}
        aria-label="Previous card"
        isDisabled={getNavigationTarget(apps, selected, -1, layout) === undefined}
        onPress={() => navigate(-1)}
      >
        <ChevronLeft aria-hidden="true" />
      </AriaButton>
      <AriaButton
        className={(state) => `${styles.navigationButton} ${navigationVisuals(state)}`}
        aria-label="Next card"
        isDisabled={getNavigationTarget(apps, selected, 1, layout) === undefined}
        onPress={() => navigate(1)}
      >
        <ChevronRight aria-hidden="true" />
      </AriaButton>
    </div>
  );
}

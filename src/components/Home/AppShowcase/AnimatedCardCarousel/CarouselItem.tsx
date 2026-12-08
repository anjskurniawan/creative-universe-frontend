import { Button as AriaButton } from "react-aria-components";
import type { CarouselApp } from "../showcase.types";
import { SubAppCard } from "../SubAppCard";
import type { CarouselLayout } from "./carousel.types";
import type { useCarousel } from "./useCarousel";
import { getPosterLayout } from "./carousel.utils";
import styles from "./AnimatedCardCarousel.module.css";

interface CarouselItemProps {
  item: CarouselApp;
  index: number;
  count: number;
  layout: CarouselLayout;
  centerHoverOnly: boolean;
  selectedId?: string;
  isPreviewOpen: boolean;
  onExplore: (app: CarouselApp) => void;
  carousel: ReturnType<typeof useCarousel>;
}

export function CarouselItem({ item, index, count, layout, centerHoverOnly, selectedId, isPreviewOpen, onExplore, carousel }: CarouselItemProps) {
  const { selected, previousSelected, hovered, dragging, dragOffset, reducedMotion, drag, suppressPress, setHovered, select, keyNavigate } = carousel;
  const { slot, previousSlot, distance, style } = getPosterLayout({ index, count, layout, selected, previousSelected, hovered, dragging, dragOffset });
  return (
    <AriaButton
      isDisabled={item.isDisabled}
      aria-pressed={
        selectedId !== undefined ? selectedId === item.id : undefined
      }
      data-choice-selected={selectedId === item.id || undefined}
      data-front={index === selected || undefined}
      data-outside-nearby-slots={distance > 3.5 || undefined}
      data-outside-close-slots={distance > 2.5 || undefined}
      data-slot-side={slot > 0 ? "right" : "left"}
      className={styles.posterButton}
      data-hoverable={!centerHoverOnly || index === selected}
      data-wrapped={
        (layout !== "stack" &&
          !dragging &&
          Math.abs(slot - previousSlot) >
            Math.floor(count / 2)) ||
        undefined
      }
      style={style}
      aria-label={
        item.profile
          ? `${item.profile.label ?? "Profile showcase"}: ${item.profile.name}. ${item.profile.role}.`
          : item.video
            ? item.name
            : `Explore ${item.name} preview`
      }
      aria-haspopup={
        selectedId !== undefined ||
        item.video ||
        item.profile?.accountProfile
          ? undefined
          : "dialog"
      }
      excludeFromTabOrder={layout !== "stack" && index !== selected}
      onHoverStart={() => {
        if (
          !drag.current?.active &&
          !reducedMotion &&
          (!centerHoverOnly || index === selected)
        )
          setHovered(index);
      }}
      onHoverEnd={() => setHovered(null)}
      onFocus={() => {
        if (
          !drag.current?.active &&
          (!centerHoverOnly || index === selected)
        )
          setHovered(index);
      }}
      onBlur={() => setHovered(null)}
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          drag.current?.active ||
          reducedMotion ||
          (centerHoverOnly && index !== selected)
        )
          return;
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          "--tilt-y",
          `${((event.clientX - rect.left) / rect.width - 0.5) * 7}deg`,
        );
        event.currentTarget.style.setProperty(
          "--tilt-x",
          `${-((event.clientY - rect.top) / rect.height - 0.5) * 5}deg`,
        );
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--tilt-y", "0deg");
        event.currentTarget.style.setProperty("--tilt-x", "0deg");
      }}
      onPress={() => {
        if (!suppressPress.current) {
          if (layout === "stack") select(index);
          if (item.video && selectedId === undefined) select(index);
          else onExplore(item);
        }
      }}
      onKeyDown={(event) => keyNavigate(event, index)}
    >
      <SubAppCard
        app={item}
        decorative
        active={
          index === selected && !isPreviewOpen && !reducedMotion
        }
        className={styles.poster}
      />
      <span className={styles.posterTag} aria-hidden="true">
        {item.name}
      </span>
    </AriaButton>
  );
}

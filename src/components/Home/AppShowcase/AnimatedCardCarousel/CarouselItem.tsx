import type { KeyboardEvent, PointerEvent } from "react";
import { Button as AriaButton } from "react-aria-components";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { CarouselEntry } from "./carousel.types";
import type { AnimatedCardCarouselProps, CarouselLayout } from "./carousel.types";
import type { useCarousel } from "./useCarousel";
import { getPosterLayout } from "./carousel.utils";
import styles from "./AnimatedCardCarousel.module.css";

interface CarouselItemProps {
  item: CarouselEntry;
  index: number;
  count: number;
  layout: CarouselLayout;
  centerHoverOnly: boolean;
  selectedId?: string;
  isPreviewOpen: boolean;
  onExplore: (app: CarouselEntry) => void;
  renderCard: AnimatedCardCarouselProps["renderCard"];
  carousel: Pick<ReturnType<typeof useCarousel>, "selected" | "previousSelected" | "hovered" | "dragging" | "dragOffset" | "reducedMotion" | "drag" | "suppressPress" | "setHovered" | "select" | "keyNavigate">;
}

export function CarouselItem({ item, index, count, layout, centerHoverOnly, selectedId, isPreviewOpen, onExplore, renderCard, carousel }: CarouselItemProps) {
  const { selected, previousSelected, hovered, dragging, dragOffset, reducedMotion, drag, suppressPress, setHovered, select, keyNavigate } = carousel;
  const { slot, previousSlot, distance, style: posterStyle } = getPosterLayout({ index, count, layout, selected, previousSelected, hovered, dragging, dragOffset });
  const active = index === selected && !item.isDisabled;
  const hoverable = !item.isDisabled && (!centerHoverOnly || active);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || drag.current?.active || reducedMotion || !hoverable) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--tilt-y", `${((event.clientX - rect.left) / rect.width - 0.5) * 7}deg`);
    event.currentTarget.style.setProperty("--tilt-x", `${-((event.clientY - rect.top) / rect.height - 0.5) * 5}deg`);
  }

  function selectSlide() {
    if (!suppressPress.current && !item.isDisabled && !isPreviewOpen) select(index, true);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) keyNavigate(event, index);
  }

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${item.name}, ${index + 1} of ${count}`}
      aria-hidden={!active || undefined}
      aria-disabled={item.isDisabled || undefined}
      tabIndex={active ? 0 : -1}
      data-choice-selected={selectedId === item.id || undefined}
      data-front={active || undefined}
      data-outside-nearby-slots={distance > 3.5 || undefined}
      data-outside-close-slots={distance > 2.5 || undefined}
      data-slot-side={slot > 0 ? "right" : "left"}
      data-hoverable={hoverable}
      data-hovered={hovered === index || undefined}
      data-wrapped={(layout !== "stack" && !dragging && Math.abs(slot - previousSlot) > Math.floor(count / 2)) || undefined}
      className={`${styles.posterButton} ${style({ outlineColor: "accent-900" })}`}
      style={posterStyle}
      onPointerEnter={() => {
        if (!drag.current?.active && !reducedMotion && hoverable) setHovered(index);
      }}
      onPointerMove={tilt}
      onPointerLeave={(event) => {
        setHovered(null);
        event.currentTarget.style.setProperty("--tilt-y", "0deg");
        event.currentTarget.style.setProperty("--tilt-x", "0deg");
      }}
      onFocus={(event) => {
        if (event.target === event.currentTarget && !drag.current?.active && hoverable) setHovered(index);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHovered(null);
      }}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.poster} inert={!active} data-showcase-content>
        {renderCard(item, active && !isPreviewOpen && !reducedMotion, (entry) => {
          if (!suppressPress.current && active && !isPreviewOpen) onExplore(entry);
        })}
      </div>
      {!active && (
        <AriaButton className={styles.slideSelector} aria-label={`Show ${item.name}`} excludeFromTabOrder preventFocusOnPress isDisabled={item.isDisabled} onPress={selectSlide} />
      )}
      <span className={`${styles.posterTag} ${style({ backgroundColor: "gray-900", color: "gray-50" })}`} aria-hidden="true">{item.name}</span>
    </div>
  );
}

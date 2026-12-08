import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { AnimatedCardCarouselProps, CarouselGesture } from "./carousel.types";
import { useReducedMotion } from "./useReducedMotion";
import { useCarouselAutoplay } from "./useCarouselAutoplay";
import { useCarouselWheel } from "./useCarouselWheel";
import { useCarouselDrag } from "./useCarouselDrag";

interface UseCarouselOptions extends Pick<AnimatedCardCarouselProps, "apps" | "onExplore" | "selectedId" | "onActiveChange"> {
  layout: NonNullable<AnimatedCardCarouselProps["layout"]>;
  autoRotate: boolean;
  wheelDrag: boolean;
  isPreviewOpen: boolean;
}

export function useCarousel({ apps, onExplore, selectedId, onActiveChange, layout, autoRotate, wheelDrag, isPreviewOpen }: UseCarouselOptions) {
  const initialIndex =
    layout === "stack"
      ? Math.max(
          0,
          apps.findIndex((item) => item.id === selectedId),
        )
      : 0;
  const [selected, setSelected] = useState(initialIndex);
  const [previousSelected, setPreviousSelected] = useState(initialIndex);
  const [hovered, setHovered] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [pointerWithin, setPointerWithin] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<CarouselGesture | null>(null);
  const shown = hovered ?? selected;
  const app = apps[shown];
  const activeId = apps[layout === "stack" ? selected : shown]?.id;
  useEffect(() => {
    if (activeId) onActiveChange?.(activeId);
  }, [activeId, onActiveChange]);
  const running =
    autoRotate &&
    !reducedMotion &&
    !pointerWithin &&
    !focusWithin &&
    !dragging &&
    !isPreviewOpen;
  const gestureOptions = { appsLength: apps.length, selected, layout, stageRef, drag, setHovered, setDragging, setDragOffset, setPreviousSelected, setSelected };
  useCarouselAutoplay({ running, selected, count: apps.length, drag, setPreviousSelected, setSelected });
  useCarouselWheel({ ...gestureOptions, wheelDrag, isPreviewOpen });
  const { pointerDown, pointerMove, finishDrag, suppressPress } = useCarouselDrag(gestureOptions);
  function select(index: number, focus = false) {
    const next =
      layout === "stack"
        ? Math.max(0, Math.min(apps.length - 1, index))
        : (index + apps.length) % apps.length;
    setHovered(null);
    setPreviousSelected(selected);
    setSelected(next);
    if (focus)
      requestAnimationFrame(() => {
        (stageRef.current?.children[next] as HTMLElement | undefined)?.focus({ preventScroll: true });
      });
  }
  function navigate(direction: number) {
    let next = selected;
    for (let count = 0; count < apps.length; count++) {
      next =
        layout === "stack"
          ? next + direction
          : (next + direction + apps.length) % apps.length;
      if (next < 0 || next >= apps.length) return;
      if (!apps[next].isDisabled) {
        select(next);
        if (layout === "stack") onExplore(apps[next]);
        return;
      }
    }
  }
  function keyNavigate(event: KeyboardEvent, index: number) {
    let next: number | undefined;
    if (event.key === "ArrowRight") next = index + 1;
    if (event.key === "ArrowLeft") next = index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = apps.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      select(next, true);
    }
  }
  return { selected, previousSelected, hovered, dragging, dragOffset, reducedMotion, stageRef, drag, suppressPress, app, running, setHovered, setPointerWithin, setFocusWithin, select, navigate, keyNavigate, pointerDown, pointerMove, finishDrag };
}

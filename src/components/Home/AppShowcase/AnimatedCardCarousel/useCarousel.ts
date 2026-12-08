import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { AnimatedCardCarouselProps, CarouselGesture } from "./carousel.types";
import { getEnabledBoundary, getNavigationTarget } from "./carousel.utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useCarouselAutoplay } from "./useCarouselAutoplay";
import { useCarouselWheel } from "./useCarouselWheel";
import { useCarouselDrag } from "./useCarouselDrag";

interface UseCarouselOptions extends Pick<AnimatedCardCarouselProps, "apps" | "onExplore" | "defaultSelectedId" | "onActiveChange"> {
  layout: NonNullable<AnimatedCardCarouselProps["layout"]>;
  autoRotate: boolean;
  wheelDrag: boolean;
  isPreviewOpen: boolean;
}

export function useCarousel({ apps, onExplore, defaultSelectedId, onActiveChange, layout, autoRotate, wheelDrag, isPreviewOpen }: UseCarouselOptions) {
  const initialIndex = apps.findIndex((item) => item.id === defaultSelectedId && !item.isDisabled);
  const firstEnabled = getEnabledBoundary(apps);
  const [selectedIndex, setSelected] = useState(initialIndex >= 0 ? initialIndex : firstEnabled ?? 0);
  const selected = apps[selectedIndex] && !apps[selectedIndex].isDisabled ? selectedIndex : firstEnabled ?? 0;
  const [previousSelected, setPreviousSelected] = useState(selected);
  const [hovered, setHovered] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [pointerWithin, setPointerWithin] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<CarouselGesture | null>(null);
  const shown = hovered !== null && apps[hovered] && !apps[hovered].isDisabled ? hovered : selected;
  const app = apps[shown];
  const activeId = apps[selected]?.isDisabled ? undefined : apps[selected]?.id;
  useEffect(() => {
    if (activeId) onActiveChange?.(activeId);
  }, [activeId, onActiveChange]);
  const nextIndex = getNavigationTarget(apps, selected, 1, layout);
  const running =
    autoRotate &&
    nextIndex !== undefined &&
    !reducedMotion &&
    !pointerWithin &&
    !focusWithin &&
    !dragging &&
    !isPreviewOpen;

  const commitOffset = useCallback((steps: number) => {
    const next = getNavigationTarget(apps, selected, steps, layout);
    if (next === undefined) return;
    setHovered(null);
    // Gesture snapping starts from the landed slot, as in the existing animation.
    setPreviousSelected(next);
    setSelected(next);
  }, [apps, selected, layout]);
  const gestureOptions = { stageRef, drag, setHovered, setDragging, setDragOffset, commitOffset };
  useCarouselAutoplay({ running, selected, nextIndex, drag, setPreviousSelected, setSelected });
  useCarouselWheel({ ...gestureOptions, wheelDrag, isPreviewOpen });
  const { pointerDown, pointerMove, finishDrag, suppressPress } = useCarouselDrag(gestureOptions);

  function select(index: number, focus = false) {
    if (!apps[index] || apps[index].isDisabled) return;
    setHovered(null);
    setPreviousSelected(selected);
    setSelected(index);
    if (focus)
      requestAnimationFrame(() => {
        (stageRef.current?.children[index] as HTMLElement | undefined)?.focus({ preventScroll: true });
      });
  }
  function navigate(direction: number) {
    const next = getNavigationTarget(apps, selected, direction, layout);
    if (next === undefined) return;
    select(next);
    if (layout === "stack") onExplore(apps[next]);
  }
  function keyNavigate(event: KeyboardEvent, index: number) {
    let next: number | undefined;
    switch (event.key) {
      case "ArrowRight": next = getNavigationTarget(apps, index, 1, layout); break;
      case "ArrowLeft": next = getNavigationTarget(apps, index, -1, layout); break;
      case "Home": next = getEnabledBoundary(apps); break;
      case "End": next = getEnabledBoundary(apps, true); break;
      default: return;
    }
    event.preventDefault();
    if (next !== undefined) select(next, true);
  }
  return { selected, previousSelected, hovered, dragging, dragOffset, reducedMotion, stageRef, drag, suppressPress, app, running, setHovered, setPointerWithin, setFocusWithin, select, navigate, keyNavigate, pointerDown, pointerMove, finishDrag };
}

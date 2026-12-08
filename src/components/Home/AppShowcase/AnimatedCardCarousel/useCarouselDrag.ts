import { useEffect, useRef, type PointerEvent } from "react";
import type { CarouselGestureOptions } from "./carousel.types";
import { posterSpread } from "./carousel.utils";

export function useCarouselDrag({ appsLength, selected, layout, drag: dragRef, setHovered, setDragging, setDragOffset, setPreviousSelected, setSelected }: CarouselGestureOptions) {
  const suppressPress = useRef(false);
  const suppressTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  useEffect(() => () => clearTimeout(suppressTimer.current), []);
  function pointerDown(event: PointerEvent<HTMLDivElement>) {
            if (event.button !== 0 || event.isPrimary === false) return;
            if (event.target instanceof Element && event.target.closest("[data-showcase-content] button:not([data-showcase-drag-surface]), [data-showcase-content] a")) return;
            dragRef.current = {
              x: event.clientX,
              y: event.clientY,
              dx: 0,
              step:
                ((event.currentTarget.firstElementChild as HTMLElement)
                  ?.offsetWidth || 240) * posterSpread(event.currentTarget),
              active: false,
            };
  }
  function pointerMove(event: PointerEvent<HTMLDivElement>) {
    const gesture = dragRef.current;
    if (!gesture) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (
      !gesture.active &&
      Math.abs(dx) > 10 &&
      Math.abs(dx) > Math.abs(dy) * 1.2
    ) {
      gesture.active = true;
      suppressPress.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setHovered(null);
      setDragging(true);
      for (const poster of event.currentTarget.children) {
        (poster as HTMLElement).style.removeProperty("--tilt-x");
        (poster as HTMLElement).style.removeProperty("--tilt-y");
      }
    }
    if (gesture.active) {
      gesture.dx = dx;
      setDragOffset(-dx / gesture.step);
    }
  }
  function finishDrag(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const gesture = dragRef.current;
    dragRef.current = null;
    setDragOffset(0);
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
    if (gesture?.active) {
      if (!cancelled && Math.abs(gesture.dx) > 35) {
        const offset = -gesture.dx / gesture.step;
        const steps =
          Math.sign(offset) * Math.max(1, Math.round(Math.abs(offset)));
        const next =
          layout === "stack"
            ? Math.max(0, Math.min(appsLength - 1, selected + steps))
            : (((selected + steps) % appsLength) + appsLength) % appsLength;
        setPreviousSelected(next);
        setSelected(next);
      }
      clearTimeout(suppressTimer.current);
      suppressTimer.current = setTimeout(() => {
        suppressPress.current = false;
      }, 80);
    }
  }
  return { pointerDown, pointerMove, finishDrag, suppressPress };
}

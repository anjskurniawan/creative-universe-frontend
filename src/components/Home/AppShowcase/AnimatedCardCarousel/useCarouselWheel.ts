import { useEffect } from "react";
import type { CarouselGestureOptions } from "./carousel.types";

interface CarouselWheelOptions extends CarouselGestureOptions {
  wheelDrag: boolean;
  isPreviewOpen: boolean;
}

export function useCarouselWheel({ wheelDrag, isPreviewOpen, stageRef, drag, selected, layout, appsLength, setHovered, setDragging, setDragOffset, setPreviousSelected, setSelected }: CarouselWheelOptions) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!wheelDrag || !stage) return;
    let offset = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || isPreviewOpen || drag.current?.active) return;
      event.preventDefault();
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? stage!.clientHeight
            : 1;
      const width =
        (stage!.firstElementChild as HTMLElement)?.offsetWidth || 240;
      const spread =
        parseFloat(
          getComputedStyle(stage!).getPropertyValue("--landing-poster-spread"),
        ) || 0.81;
      offset += (delta * unit) / Math.max(60, width * spread);
      setHovered(null);
      setDragging(true);
      setDragOffset(offset);
      for (const poster of stage!.children) {
        (poster as HTMLElement).style.removeProperty("--tilt-x");
        (poster as HTMLElement).style.removeProperty("--tilt-y");
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        const target = selected + Math.round(offset);
        const next = layout === "stack" ? Math.max(0, Math.min(appsLength - 1, target)) : ((target % appsLength) + appsLength) % appsLength;
        setPreviousSelected(next);
        setSelected(next);
        offset = 0;
        setDragOffset(0);
        setDragging(false);
      }, 160);
    }
    stage.addEventListener("wheel", wheel, { passive: false });
    return () => {
      stage.removeEventListener("wheel", wheel);
      clearTimeout(timer);
    };
  }, [wheelDrag, selected, layout, appsLength, isPreviewOpen, stageRef, drag, setHovered, setDragging, setDragOffset, setPreviousSelected, setSelected]);

}

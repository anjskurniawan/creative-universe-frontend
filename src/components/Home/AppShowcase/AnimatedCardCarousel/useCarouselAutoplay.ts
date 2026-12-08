import { useEffect, type RefObject } from "react";
import type { CarouselGesture } from "./carousel.types";

interface CarouselAutoplayOptions {
  running: boolean;
  selected: number;
  count: number;
  drag: RefObject<CarouselGesture | null>;
  setPreviousSelected: (value: number) => void;
  setSelected: (value: number) => void;
}

export function useCarouselAutoplay({ running, selected, count, drag, setPreviousSelected, setSelected }: CarouselAutoplayOptions) {
  useEffect(() => {
    if (!running || count < 2) return;
    const timer = setInterval(() => {
      if (document.hidden || drag.current) return;
      setPreviousSelected(selected);
      setSelected((selected + 1) % count);
    }, 7000);
    return () => clearInterval(timer);
  }, [running, selected, count, drag, setPreviousSelected, setSelected]);
}

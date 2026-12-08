import { useEffect, type RefObject } from "react";
import type { CarouselGesture } from "./carousel.types";

interface CarouselAutoplayOptions {
  running: boolean;
  selected: number;
  nextIndex: number | undefined;
  drag: RefObject<CarouselGesture | null>;
  setPreviousSelected: (value: number) => void;
  setSelected: (value: number) => void;
}

export function useCarouselAutoplay({ running, selected, nextIndex, drag, setPreviousSelected, setSelected }: CarouselAutoplayOptions) {
  useEffect(() => {
    if (!running || nextIndex === undefined) return;
    const timer = setInterval(() => {
      if (document.hidden || drag.current) return;
      setPreviousSelected(selected);
      setSelected(nextIndex);
    }, 7000);
    return () => clearInterval(timer);
  }, [running, selected, nextIndex, drag, setPreviousSelected, setSelected]);
}

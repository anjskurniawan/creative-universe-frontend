import { useLayoutEffect, useRef } from "react";
import type { Step } from "./login.types";

export function useStepTransition(step: Step) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const previousHeight = useRef<number | null>(null);
  const animations = useRef<Animation[]>([]);

  useLayoutEffect(() => {
    const fromHeight = previousHeight.current;
    previousHeight.current = null;
    const container = containerRef.current;
    const section = sectionRef.current;
    if (fromHeight === null || !container || !section ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        typeof container.animate !== "function") return;

    const toHeight = container.getBoundingClientRect().height;
    const options = { duration: 220, easing: "cubic-bezier(0.2, 0, 0, 1)" };
    animations.current = [
      container.animate([
        { height: `${fromHeight}px`, overflow: "clip" },
        { height: `${toHeight}px`, overflow: "clip" },
      ], options),
      section.animate([
        { opacity: 0.45, transform: `translateY(${step === "password" ? 6 : -6}px)` },
        { opacity: 1, transform: "translateY(0)" },
      ], options),
    ];

    return () => {
      animations.current.forEach(animation => animation.cancel());
      animations.current = [];
    };
  }, [step]);

  function captureTransition() {
    previousHeight.current = containerRef.current?.getBoundingClientRect().height ?? null;
    animations.current.forEach(animation => animation.cancel());
  }

  return { containerRef, sectionRef, captureTransition };
}

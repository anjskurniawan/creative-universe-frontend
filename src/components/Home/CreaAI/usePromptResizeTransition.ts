import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function usePromptResizeTransition(enabled: boolean) {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!enabled || reducedMotion || !container || !content ||
        typeof ResizeObserver === "undefined" || typeof container.animate !== "function") return;

    let previousHeight = content.getBoundingClientRect().height;
    let animation: Animation | null = null;

    // Measure the intrinsic content, not the animated outer section.
    // This preserves native prompt focus and lets following sections reflow.
    const observer = new ResizeObserver(() => {
      const nextHeight = content.getBoundingClientRect().height;
      if (Math.abs(nextHeight - previousHeight) < 0.5) return;

      const fromHeight = animation?.playState === "running" || animation?.pending
        ? container.getBoundingClientRect().height
        : previousHeight;
      previousHeight = nextHeight;
      animation?.cancel();

      animation = container.animate(
        [
          { height: `${fromHeight}px`, overflow: "clip", overflowClipMargin: "12px" },
          { height: `${nextHeight}px`, overflow: "clip", overflowClipMargin: "12px" },
        ],
        { duration: 240, easing: "cubic-bezier(0.2, 0, 0, 1)" }
      );
    });

    observer.observe(content);

    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [enabled, reducedMotion]);

  return { containerRef, contentRef };
}

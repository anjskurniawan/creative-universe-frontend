import { useLayoutEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function usePromptResizeTransition(enabled: boolean, compact: boolean, animationRef: RefObject<Animation | null>) {
  const regionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const previous = useRef<boolean | null>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const region = regionRef.current;
    const content = contentRef.current;
    const wasCompact = previous.current;
    previous.current = enabled ? compact : null;

    if (!enabled || reducedMotion || !region || !content ||
        typeof region.animate !== "function") {
      animationRef.current?.cancel();
      animationRef.current = null;
      return;
    }
    if (wasCompact === null || wasCompact === compact) return;

    const fullHeight = content.getBoundingClientRect().height;
    const gap = parseFloat(getComputedStyle(region.parentElement!).rowGap) || 0;
    const currentAnimation = animationRef.current;
    const interrupted = currentAnimation?.playState === "running" || currentAnimation?.pending;
    const currentStyle = getComputedStyle(region);
    const fromHeight = interrupted ? region.getBoundingClientRect().height : wasCompact ? 0 : fullHeight;
    const fromMargin = interrupted ? parseFloat(currentStyle.marginBlockStart) : wasCompact ? -gap : 0;
    const fromOpacity = interrupted ? Number(currentStyle.opacity) : wasCompact ? 0 : 1;
    currentAnimation?.cancel();

    // Animate the toolbar's actual layout contribution inside the native surface.
    // The prompt border and background therefore grow downward with the toolbar.
    animationRef.current = region.animate(
      [
        { height: `${fromHeight}px`, marginBlockStart: `${fromMargin}px`, opacity: fromOpacity, overflow: "clip" },
        { height: `${compact ? 0 : fullHeight}px`, marginBlockStart: `${compact ? -gap : 0}px`, opacity: compact ? 0 : 1, overflow: "clip" },
      ],
      { duration: 380, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
    );
  }, [enabled, compact, reducedMotion, animationRef]);

  useLayoutEffect(() => () => {
    animationRef.current?.cancel();
    animationRef.current = null;
    previous.current = null;
  }, [animationRef]);

  return { regionRef, contentRef };
}

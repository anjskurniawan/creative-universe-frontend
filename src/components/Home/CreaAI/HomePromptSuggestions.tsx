import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { PromptSuggestions, type PromptSuggestion } from "@/components/PromptContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HomePromptSuggestionsProps {
  resizeAnimationRef: RefObject<Animation | null>;
  suggestions: readonly PromptSuggestion[];
  onSelect: (suggestion: PromptSuggestion) => void;
}

export default function HomePromptSuggestions({ resizeAnimationRef, suggestions, onSelect }: HomePromptSuggestionsProps) {
  const [ready, setReady] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    // The prompt's layout effect registers its animation before this effect runs.
    // Wait for its actual completion, including interrupted/reversed transitions.
    async function reveal() {
      let animation = reducedMotion ? null : resizeAnimationRef.current;
      while (animation && !cancelled) {
        try {
          await animation.finished;
        } catch {
          // A reversed transition can cancel the previous animation.
        }
        if (resizeAnimationRef.current === animation) break;
        animation = resizeAnimationRef.current;
      }
      if (!cancelled) setReady(true);
    }

    void Promise.resolve().then(reveal);
    return () => { cancelled = true; };
  }, [resizeAnimationRef, reducedMotion]);

  useLayoutEffect(() => {
    const region = regionRef.current;
    if (!ready || reducedMotion || !region || typeof region.animate !== "function") return;

    const title = region.querySelector("h3");
    const buttons = Array.from(region.querySelectorAll("button"));
    const elements = title ? [title, ...buttons] : buttons;
    const height = region.getBoundingClientRect().height;
    const parent = region.parentElement;
    const gap = parent ? parseFloat(getComputedStyle(parent).rowGap) || 0 : 0;
    const easing = "cubic-bezier(0.4, 0, 0.2, 1)";

    const animations = [
      region.animate(
        [
          { height: "0px", marginBlockEnd: `-${gap}px`, overflow: "clip" },
          { height: `${height}px`, marginBlockEnd: "0px", overflow: "clip" },
        ],
        { duration: 600, easing }
      ),
      ...elements.map((element, index) => element.animate(
        [
          { opacity: 0, translate: element === title ? "0 32px" : "0 24px", visibility: "hidden" },
          { opacity: 1, translate: "0 0", visibility: "visible" },
        ],
        { duration: 450, delay: index * 550, easing, fill: "backwards" }
      )),
    ];

    return () => animations.forEach(animation => animation.cancel());
  }, [ready, reducedMotion]);

  if (!ready) return null;

  return (
    <div ref={regionRef} className="min-w-0">
      <PromptSuggestions suggestions={suggestions} onSelect={onSelect} />
    </div>
  );
}

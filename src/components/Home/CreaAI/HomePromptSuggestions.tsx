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
    if (elements.length === 0) return;

    const bounds = region.getBoundingClientRect();
    const parent = region.parentElement;
    const gap = parent ? parseFloat(getComputedStyle(parent).rowGap) || 0 : 0;
    const easing = "cubic-bezier(0.4, 0, 0.2, 1)";
    const revealDuration = 450;
    const stagger = 550;
    const totalDuration = (elements.length - 1) * stagger + revealDuration;

    // Measure the native wrapped layout before applying any animations.
    // Grow only as far as the next visible element, rather than reserving
    // the entire list height before its individual suggestions appear.
    const bottoms = elements.map(element => element.getBoundingClientRect().bottom - bounds.top);
    let visibleHeight = 0;
    const heightFrames: Keyframe[] = [{
      offset: 0,
      height: "0px",
      marginBlockEnd: `-${gap}px`,
      overflow: "clip",
      easing,
    }];

    elements.forEach((_, index) => {
      if (index > 0) {
        heightFrames.push({
          offset: index * stagger / totalDuration,
          height: `${visibleHeight}px`,
          marginBlockEnd: "0px",
          overflow: "clip",
          easing,
        });
      }

      // Suggestions on the same wrapped row share its height.
      visibleHeight = index === elements.length - 1
        ? bounds.height
        : Math.min(bounds.height, Math.max(visibleHeight, bottoms[index]));

      heightFrames.push({
        offset: (index * stagger + revealDuration) / totalDuration,
        height: `${visibleHeight}px`,
        marginBlockEnd: "0px",
        overflow: "clip",
        easing,
      });
    });

    const animations = [
      region.animate(heightFrames, { duration: totalDuration, easing: "linear" }),
      ...elements.map((element, index) => element.animate(
        [
          { opacity: 0, translate: element === title ? "0 32px" : "0 24px", visibility: "hidden" },
          { opacity: 1, translate: "0 0", visibility: "visible" },
        ],
        { duration: revealDuration, delay: index * stagger, easing, fill: "backwards" }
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

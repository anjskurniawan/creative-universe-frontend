import { useLayoutEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function usePromptViewportFollow(
  enabled: boolean,
  scrollContentRef: RefObject<HTMLDivElement | null>
) {
  const sectionRef = useRef<HTMLElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const editor = editorRef.current;
    const scrollContent = scrollContentRef.current;
    if (!enabled || !section || !editor || !scrollContent) return;

    const viewport = window.visualViewport;
    const mobile = window.matchMedia("(width < 768px)");
    const navbar = document.querySelector<HTMLElement>(".global-navbar");
    const scroller = document.scrollingElement;
    const originalPadding = scrollContent.style.paddingBottom;
    let frame = 0;
    let anchor: number | null = null;
    let paused = false;
    let appliedPadding = originalPadding;

    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }

    function sync() {
      frame = 0;
      if (!editor || !scrollContent || !scroller ||
          !mobile.matches ||
          (viewport && Math.abs(viewport.scale - 1) > 0.01)) return;

      // Keep enough document scroll range when the virtual keyboard overlays
      // the layout viewport, including roles with very little content.
      const keyboardInset = viewport
        ? Math.max(0, document.documentElement.clientHeight - viewport.height)
        : 0;
      const nextPadding = keyboardInset > 80
        ? `${Math.ceil(keyboardInset)}px`
        : originalPadding;
      if (nextPadding !== appliedPadding) {
        scrollContent.style.paddingBottom = nextPadding;
        appliedPadding = nextPadding;
      }

      if (paused || !editor.contains(document.activeElement)) return;

      const viewportTop = viewport?.offsetTop ?? 0;
      const viewportBottom = viewportTop + (viewport?.height ?? window.innerHeight);
      const topLimit = Math.max(viewportTop, navbar?.getBoundingClientRect().bottom ?? viewportTop) + 16;
      const bottomLimit = viewportBottom - 16;
      const available = bottomLimit - topLimit;
      if (available <= 0) return;

      const bounds = editor.getBoundingClientRect();
      const input = editor.querySelector<HTMLElement>("[contenteditable=true]");
      // If the entire field cannot fit, prioritize the editable area.
      const target = bounds.height <= available || !input ? bounds : input.getBoundingClientRect();
      if (anchor === null) anchor = target.top - viewportTop;
      const desiredTop = Math.max(
        topLimit,
        Math.min(viewportTop + anchor, bottomLimit - target.height)
      );

      // Follow each layout frame. Do not queue a separate smooth scroll for
      // each suggestion, which would lag behind the native height animation.
      let delta = target.top - desiredTop;
      if (delta < 0 && target.top >= topLimit) delta = 0;
      if (Math.abs(delta) < 1) return;

      const step = reducedMotion || Math.abs(delta) <= 6
        ? delta
        : Math.sign(delta) * Math.max(3, Math.abs(delta) * 0.25);
      const before = scroller.scrollTop;
      window.scrollBy({ top: step, behavior: "instant" });
      if (Math.abs(scroller.scrollTop - before) >= 0.5 && Math.abs(delta - step) >= 1) schedule();
    }

    function pause() {
      paused = true;
    }

    function resumeOnEditorFocus(event: FocusEvent) {
      if (editor?.contains(event.target as Node)) {
        paused = false;
        anchor = null;
        schedule();
      }
    }

    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    observer?.observe(section);
    observer?.observe(editor);
    viewport?.addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", schedule);
    window.addEventListener("resize", schedule);
    window.addEventListener("touchmove", pause, { passive: true });
    window.addEventListener("wheel", pause, { passive: true });
    editor.addEventListener("focusin", resumeOnEditorFocus);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      viewport?.removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("touchmove", pause);
      window.removeEventListener("wheel", pause);
      editor.removeEventListener("focusin", resumeOnEditorFocus);
      scrollContent.style.paddingBottom = originalPadding;
    };
  }, [enabled, reducedMotion, scrollContentRef]);

  return { sectionRef, editorRef };
}

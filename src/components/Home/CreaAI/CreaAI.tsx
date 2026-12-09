"use client";

import { useEffect, useRef, type RefObject } from "react";
import { AIButton } from "@react-spectrum/ai";
import { Disclosure, DisclosureTitle, DisclosurePanel } from "@react-spectrum/s2/Disclosure";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import CreaPrompt from "./CreaPrompt";
import { getPromptConfig } from "@/components/PromptContext";
import HomePromptSuggestions from "./HomePromptSuggestions";
import { useCreaPrompt } from "./useCreaPrompt";
import { usePromptViewportFollow } from "./usePromptViewportFollow";
import type { HomeRole } from "../home.types";

interface CreaAIProps {
  role?: HomeRole;
  scrollContentRef: RefObject<HTMLDivElement | null>;
  isCollapsible?: boolean;
  isExpanded: boolean;
  onExpandedChange: (next: boolean) => void;
}

export default function CreaAI({ role = "creative", scrollContentRef, isCollapsible = true, isExpanded, onExpandedChange }: CreaAIProps) {
  const config = getPromptConfig(role);
  const { submitted, active, value, promptRef, selectSuggestion, onSubmit, onChange, onFocus, onBlur } = useCreaPrompt();
  const triggerRef = useRef<HTMLDivElement>(null);
  const resizeAnimationRef = useRef<Animation | null>(null);
  const { sectionRef, editorRef } = usePromptViewportFollow(!isCollapsible && active, scrollContentRef);

  useEffect(() => {
    if (isCollapsible && isExpanded) promptRef.current?.focus();
  }, [isCollapsible, isExpanded, promptRef]);

  if (isCollapsible && !isExpanded) {
    return (
      <div ref={triggerRef} className="flex min-w-0 items-start">
        <AIButton size="M" onPress={() => onExpandedChange(true)}>Crea AI</AIButton>
      </div>
    );
  }

  function onCollapse(next: boolean) {
    onExpandedChange(next);
    if (!next) requestAnimationFrame(() => triggerRef.current?.querySelector("button")?.focus());
  }

  const compact = !isCollapsible && !active && !submitted && value.toString().length === 0;

  const content = (
    <div className="flex min-w-0 flex-col gap-3">
      {active && !submitted && <HomePromptSuggestions resizeAnimationRef={resizeAnimationRef} suggestions={config.suggestions} onSelect={selectSuggestion} />}
      <div ref={editorRef} className="min-w-0">
        <CreaPrompt resizeAnimationRef={resizeAnimationRef} animateResize={!isCollapsible} compact={compact} contexts={config.contexts} promptRef={promptRef} value={value} submitted={submitted} onSubmit={onSubmit} onChange={onChange} />
      </div>
    </div>
  );

  if (!isCollapsible) {
    return (
      <section ref={sectionRef} aria-label="Crea AI" className="min-w-0" onFocusCapture={onFocus} onBlurCapture={onBlur}>
        {content}
      </section>
    );
  }

  return (
    <section aria-labelledby="crea-ai-heading" className="min-w-0" onFocusCapture={onFocus} onBlurCapture={onBlur}>
      <Disclosure isQuiet size="M" density="compact" isExpanded={isExpanded} onExpandedChange={onCollapse} styles={style({ width: "full" })}>
        <DisclosureTitle id="crea-ai-heading" level={2} styles={style({ font: "title", fontWeight: "medium" })}>Crea AI</DisclosureTitle>
        <DisclosurePanel>
          {content}
        </DisclosurePanel>
      </Disclosure>
    </section>
  );
}

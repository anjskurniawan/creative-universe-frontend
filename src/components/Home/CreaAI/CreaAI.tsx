"use client";

import { useEffect, useRef } from "react";
import { Link } from "@react-spectrum/s2/Link";
import { AIButton } from "@react-spectrum/ai";
import { Disclosure, DisclosureTitle, DisclosurePanel } from "@react-spectrum/s2/Disclosure";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import CreaPrompt from "./CreaPrompt";
import PromptSuggestions from "./PromptSuggestions";
import { useCreaPrompt } from "./useCreaPrompt";
import type { HomeRole } from "../home.types";
import { getPromptConfig } from "./prompt.data";

interface CreaAIProps {
  role?: HomeRole;
  isExpanded: boolean;
  onExpandedChange: (next: boolean) => void;
}

export default function CreaAI({ role = "creative", isExpanded, onExpandedChange }: CreaAIProps) {
  const config = getPromptConfig(role);
  const { submitted, active, value, promptRef, selectSuggestion, onSubmit, onChange, onFocus, onBlur } = useCreaPrompt();
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isExpanded) promptRef.current?.focus();
  }, [isExpanded, promptRef]);

  if (!isExpanded) {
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

  return (
    <section aria-labelledby="crea-ai-heading" className="min-w-0" onFocusCapture={onFocus} onBlurCapture={onBlur}>
      <Disclosure isQuiet size="M" density="compact" isExpanded={isExpanded} onExpandedChange={onCollapse} styles={style({ width: "full" })}>
        <DisclosureTitle id="crea-ai-heading" level={2} styles={style({ font: "title", fontWeight: "medium" })}>Crea AI</DisclosureTitle>
        <DisclosurePanel>
          <div className="flex min-w-0 flex-col gap-3">
            <CreaPrompt contexts={config.contexts} promptRef={promptRef} value={value} submitted={submitted} onSubmit={onSubmit} onChange={onChange} />
            {active && !submitted && <PromptSuggestions suggestions={config.suggestions} onSelect={selectSuggestion} />}
            <Link href="/crea-ai">Open Crea AI</Link>
          </div>
        </DisclosurePanel>
      </Disclosure>
    </section>
  );
}

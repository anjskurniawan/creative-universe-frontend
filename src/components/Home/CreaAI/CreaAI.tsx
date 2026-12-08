"use client";

import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import CreaPrompt from "./CreaPrompt";
import PromptSuggestions from "./PromptSuggestions";
import { useCreaPrompt } from "./useCreaPrompt";

export default function CreaAI() {
  const { submitted, active, value, promptRef, selectSuggestion, onSubmit, onChange, onFocus, onBlur } = useCreaPrompt();

  return (
    <section
      aria-labelledby="crea-ai-heading"
      className="flex min-w-0 flex-col gap-3"
      onFocusCapture={onFocus}
      onBlurCapture={onBlur}
    >
      <h2 id="crea-ai-heading" className={style({ font: "title", fontWeight: "medium", color: "gray-900" })}>Crea AI</h2>
      <CreaPrompt promptRef={promptRef} value={value} submitted={submitted} onSubmit={onSubmit} onChange={onChange} />
      {active && !submitted && <PromptSuggestions onSelect={selectSuggestion} />}
    </section>
  );
}

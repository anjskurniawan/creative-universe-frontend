import { useRef, useState, type ComponentRef, type FocusEvent } from "react";
import { PromptField, PromptFieldValue } from "@react-spectrum/ai";
import type { PromptSuggestion } from "./prompt.types";
import { createSuggestionValue } from "./prompt.utils";

export function useCreaPrompt() {
  const [submitted, setSubmitted] = useState(false);
  const [active, setActive] = useState(false);
  const [value, setValue] = useState(() => new PromptFieldValue([]));
  const promptRef = useRef<ComponentRef<typeof PromptField>>(null);

  function selectSuggestion(suggestion: PromptSuggestion) {
    setValue(createSuggestionValue(suggestion));
    setSubmitted(false);
    promptRef.current?.focus();
  }

  function onSubmit(prompt: PromptFieldValue) {
    if (!prompt.toString().trim()) return;
    setValue(new PromptFieldValue([]));
    setSubmitted(true);
  }

  function onChange(next: PromptFieldValue) {
    setValue(next);
    setSubmitted(false);
  }

  function onFocus() {
    setActive(true);
  }

  function onBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setActive(false);
  }

  return { submitted, active, value, promptRef, selectSuggestion, onSubmit, onChange, onFocus, onBlur };
}

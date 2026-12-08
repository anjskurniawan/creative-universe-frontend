import { PromptFieldValue } from "@react-spectrum/ai";
import type { PromptContext, PromptSuggestion } from "./prompt.types";

export function contextToken(context: PromptContext) {
  return {
    type: "token" as const,
    text: context.label,
    value: {
      type: "custom" as const,
      anchor: "@",
      valueType: "context",
      data: { id: context.id },
    },
  };
}

export function createSuggestionValue(suggestion: PromptSuggestion) {
  const next = new PromptFieldValue([
    { type: "text", text: suggestion.prefix },
    contextToken(suggestion.context),
    { type: "text", text: " " },
  ]);
  const end = { index: next.segments.length - 1, offset: next.segments[next.segments.length - 1].text.length };
  return next.withSelectedRange(new PromptFieldValue.SelectedRange(end));
}

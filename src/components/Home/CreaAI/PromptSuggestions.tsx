import { MessageSuggestion, MessageSuggestionList } from "@react-spectrum/ai";
import type { PromptSuggestion } from "./prompt.types";

interface PromptSuggestionsProps {
  suggestions: readonly PromptSuggestion[];
  onSelect: (suggestion: PromptSuggestion) => void;
}

export default function PromptSuggestions({ suggestions, onSelect }: PromptSuggestionsProps) {
  return (
    <MessageSuggestionList title="Try asking" size="S">
      {suggestions.map(suggestion => (
        <MessageSuggestion key={suggestion.label} onPress={() => onSelect(suggestion)}>
          {suggestion.label}
        </MessageSuggestion>
      ))}
    </MessageSuggestionList>
  );
}

import { MessageSuggestion, MessageSuggestionList } from "@react-spectrum/ai";
import { suggestions } from "./prompt.data";
import type { PromptSuggestion } from "./prompt.types";

interface PromptSuggestionsProps {
  onSelect: (suggestion: PromptSuggestion) => void;
}

export default function PromptSuggestions({ onSelect }: PromptSuggestionsProps) {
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

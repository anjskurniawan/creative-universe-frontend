import type { ComponentRef, RefObject } from "react";
import { PromptField, PromptFieldValue, PromptToken, PromptTokenField, PromptFieldToolbar, PromptFieldSubmitButton } from "@react-spectrum/ai";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { renderCompletions, type PromptContext } from "@/components/PromptContext";

interface CreaPromptProps {
  contexts: readonly PromptContext[];
  promptRef: RefObject<ComponentRef<typeof PromptField> | null>;
  value: PromptFieldValue;
  submitted: boolean;
  compact?: boolean;
  onSubmit: (prompt: PromptFieldValue) => void;
  onChange: (value: PromptFieldValue) => void;
}

export default function CreaPrompt({ contexts, promptRef, value, submitted, compact = false, onSubmit, onChange }: CreaPromptProps) {
  return (
    <PromptField
      ref={promptRef}
      size="S"
      styles={style({ width: "full" })}
      value={value}
      aiDisclaimer={submitted ? <span role="status">Prompt received locally. AI is not connected.</span> : false}
      onSubmit={onSubmit}
      onChange={onChange}
    >
      <PromptTokenField
        placeholder="How can I help you today?"
        completionTrigger={/(?<=^|\s)[@/]/}
        renderCompletions={(filterValue, valueType) => renderCompletions(filterValue, valueType, contexts)}
      >
        {token => <PromptToken token={token}>{token.text}</PromptToken>}
      </PromptTokenField>
      {!compact && (
        <PromptFieldToolbar>
          <span aria-hidden="true" />
          <PromptFieldSubmitButton />
        </PromptFieldToolbar>
      )}
    </PromptField>
  );
}

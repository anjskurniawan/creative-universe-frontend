import type { ComponentRef, RefObject } from "react";
import { PromptField, PromptFieldValue, PromptToken, PromptTokenField, PromptFieldToolbar, PromptFieldSubmitButton } from "@react-spectrum/ai";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { renderCompletions, type PromptContext } from "@/components/PromptContext";
import { usePromptResizeTransition } from "./usePromptResizeTransition";

interface CreaPromptProps {
  contexts: readonly PromptContext[];
  promptRef: RefObject<ComponentRef<typeof PromptField> | null>;
  value: PromptFieldValue;
  submitted: boolean;
  compact?: boolean;
  animateResize?: boolean;
  resizeAnimationRef: RefObject<Animation | null>;
  onSubmit: (prompt: PromptFieldValue) => void;
  onChange: (value: PromptFieldValue) => void;
}

export default function CreaPrompt({ contexts, promptRef, value, submitted, compact = false, animateResize = false, resizeAnimationRef, onSubmit, onChange }: CreaPromptProps) {
  const { regionRef, contentRef } = usePromptResizeTransition(animateResize, compact, resizeAnimationRef);
  const toolbar = (
    <PromptFieldToolbar>
      <span aria-hidden="true" />
      <PromptFieldSubmitButton />
    </PromptFieldToolbar>
  );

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
      {animateResize ? (
        <div
          ref={regionRef}
          inert={compact}
          aria-hidden={compact || undefined}
          style={{
            flexShrink: 0,
            height: compact ? 0 : undefined,
            // Offset the native PromptField's 16px gap when the toolbar is hidden.
            marginBlockStart: compact ? "-1rem" : undefined,
            opacity: compact ? 0 : 1,
            overflow: compact ? "clip" : undefined,
          }}
        >
          <div ref={contentRef} className="flow-root">{toolbar}</div>
        </div>
      ) : !compact && toolbar}
    </PromptField>
  );
}

"use client";

import { useState } from "react";
import { PromptField, PromptTokenField, PromptFieldToolbar, PromptFieldSubmitButton } from "@react-spectrum/ai";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function HomePrompt() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section aria-label="AI prompt" className="min-w-0">
      <PromptField
        size="S"
        styles={style({ width: "full" })}
        aiDisclaimer={<span role="status">{submitted ? "Prompt received locally. AI is not connected." : "AI preview. No data is sent."}</span>}
        onSubmit={prompt => {
          if (prompt.toString().trim()) setSubmitted(true);
        }}
        onChange={() => setSubmitted(false)}
      >
        <PromptTokenField placeholder="Ask anything..." />
        <PromptFieldToolbar>
          <span aria-hidden="true" />
          <PromptFieldSubmitButton />
        </PromptFieldToolbar>
      </PromptField>
    </section>
  );
}

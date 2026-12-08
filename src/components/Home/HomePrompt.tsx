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
        aiDisclaimer={submitted ? <span role="status">Prompt received locally. AI is not connected.</span> : false}
        onSubmit={prompt => {
          if (prompt.toString().trim()) setSubmitted(true);
        }}
        onChange={() => setSubmitted(false)}
      >
        <PromptTokenField placeholder="How can I help you today?" />
        <PromptFieldToolbar>
          <span aria-hidden="true" />
          <PromptFieldSubmitButton />
        </PromptFieldToolbar>
      </PromptField>
    </section>
  );
}

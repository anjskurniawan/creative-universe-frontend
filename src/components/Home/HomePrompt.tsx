"use client";

import { useState } from "react";
import { PromptField, PromptTokenField, PromptFieldToolbar, PromptFieldSubmitButton } from "@react-spectrum/ai";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function HomePrompt() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section aria-labelledby="crea-ai-heading" className="flex min-w-0 flex-col gap-3">
      <h2 id="crea-ai-heading" className={style({ font: "title", fontWeight: "medium", color: "gray-900" })}>Crea AI</h2>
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

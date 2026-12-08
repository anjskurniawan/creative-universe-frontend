"use client";

import { useRef, useState, type ComponentRef } from "react";
import {
  InsertTextMenuItem,
  InsertTokenMenuItem,
  MessageSuggestion,
  MessageSuggestionList,
  PromptField,
  PromptFieldValue,
  PromptToken,
  PromptTokenField,
  PromptFieldToolbar,
  PromptFieldSubmitButton,
} from "@react-spectrum/ai";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const contexts = [
  { id: "odcs", label: "ODCS" },
  { id: "attention", label: "Need Attention" },
  { id: "tasks", label: "My tasks" },
] as const;

const commands = [
  { id: "summarize", label: "/summarize", text: "Summarize " },
  { id: "review", label: "/review", text: "Review " },
  { id: "plan", label: "/plan", text: "Create a plan for " },
] as const;

function contextToken(context: (typeof contexts)[number]) {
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

const suggestions = [
  { label: "Summarize my pending actions", prefix: "Summarize ", context: contexts[1] },
  { label: "Review my active tasks", prefix: "Review ", context: contexts[2] },
  { label: "Summarize ODCS tasks", prefix: "Summarize ", context: contexts[0] },
] as const;

function renderCompletions(filterValue: string, valueType: string | null) {
  const query = filterValue.slice(1).toLowerCase();
  if (filterValue.startsWith("@") && (!valueType || valueType === "context")) {
    return contexts.filter(context => context.label.toLowerCase().includes(query)).map(context => (
      <InsertTokenMenuItem key={context.id} id={context.id} token={contextToken(context)}>
        {context.label}
      </InsertTokenMenuItem>
    ));
  }
  if (filterValue.startsWith("/") && !valueType) {
    return commands.filter(command => command.id.includes(query)).map(command => (
      <InsertTextMenuItem key={command.id} id={command.id} text={command.text}>
        {command.label}
      </InsertTextMenuItem>
    ));
  }
  return null;
}

export default function HomePrompt() {
  const [submitted, setSubmitted] = useState(false);
  const [active, setActive] = useState(false);
  const [value, setValue] = useState(() => new PromptFieldValue([]));
  const promptRef = useRef<ComponentRef<typeof PromptField>>(null);

  function selectSuggestion(suggestion: (typeof suggestions)[number]) {
    const next = new PromptFieldValue([
      { type: "text", text: suggestion.prefix },
      contextToken(suggestion.context),
      { type: "text", text: " " },
    ]);
    const end = { index: next.segments.length - 1, offset: next.segments[next.segments.length - 1].text.length };
    setValue(next.withSelectedRange(new PromptFieldValue.SelectedRange(end)));
    setSubmitted(false);
    promptRef.current?.focus();
  }

  return (
    <section
      aria-labelledby="crea-ai-heading"
      className="flex min-w-0 flex-col gap-3"
      onFocusCapture={() => setActive(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(false);
      }}
    >
      <h2 id="crea-ai-heading" className={style({ font: "title", fontWeight: "medium", color: "gray-900" })}>Crea AI</h2>
      <PromptField
        ref={promptRef}
        size="S"
        styles={style({ width: "full" })}
        value={value}
        aiDisclaimer={submitted ? <span role="status">Prompt received locally. AI is not connected.</span> : false}
        onSubmit={prompt => {
          if (!prompt.toString().trim()) return;
          setValue(new PromptFieldValue([]));
          setSubmitted(true);
        }}
        onChange={next => {
          setValue(next);
          setSubmitted(false);
        }}
      >
        <PromptTokenField
          placeholder="How can I help you today?"
          completionTrigger={/(?<=^|\s)[@/]/}
          renderCompletions={renderCompletions}
        >
          {token => <PromptToken token={token}>{token.text}</PromptToken>}
        </PromptTokenField>
        <PromptFieldToolbar>
          <span aria-hidden="true" />
          <PromptFieldSubmitButton />
        </PromptFieldToolbar>
      </PromptField>
      {active && !submitted && (
        <MessageSuggestionList title="Try asking" size="S">
          {suggestions.map(suggestion => (
            <MessageSuggestion key={suggestion.label} onPress={() => selectSuggestion(suggestion)}>
              {suggestion.label}
            </MessageSuggestion>
          ))}
        </MessageSuggestionList>
      )}
    </section>
  );
}

import { useState } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Button } from "@react-spectrum/s2/Button";
import { TextField } from "@react-spectrum/s2/TextField";
import { Switch } from "@react-spectrum/s2/Switch";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Project from "@react-spectrum/s2/icons/Project";
import { Container } from "@/components/Layout";
import type { getPromptConfig } from "@/components/PromptContext";
import type { Conversation, CreaAIView } from "./creaAI.types";

interface Props {
  view: CreaAIView;
  conversations: Conversation[];
  activeId: string | null;
  suggestions: ReturnType<typeof getPromptConfig>["suggestions"];
  suggestionsEnabled: boolean;
  onSuggestionsChange: (enabled: boolean) => void;
  onSelectChat: (id: string) => void;
  onUsePrompt: (suggestion: ReturnType<typeof getPromptConfig>["suggestions"][number]) => void;
}

interface ProjectGroup {
  id: string;
  name: string;
  chatIds: string[];
}

export default function CreaAISections({
  view, conversations, activeId, suggestions, suggestionsEnabled,
  onSuggestionsChange, onSelectChat, onUsePrompt,
}: Props) {
  const [projects, setProjects] = useState<ProjectGroup[]>([]);
  const [name, setName] = useState("");
  if (view === "chat") return null;

  function createProject() {
    const title = name.trim();
    if (!title) return;
    setProjects(current => [...current, { id: crypto.randomUUID(), name: title, chatIds: [] }]);
    setName("");
  }

  return (
    <Container variant="compact" className="min-h-0 flex-1 overflow-y-auto py-6">
      <div className="flex flex-col gap-6">
        {view === "projects" && (
          <>
            <div className="flex flex-col gap-2">
              <h2 className={`cu-type-heading-l ${style({ font: "title-lg", margin: 0 })}`}>Projects</h2>
              <p className={`cu-type-body-m ${style({ font: "body", margin: 0 })}`}>Organize related Crea AI conversations in one place.</p>
            </div>
            <form className="flex flex-wrap items-end gap-3" onSubmit={event => { event.preventDefault(); createProject(); }}>
              <TextField label="Project name" value={name} onChange={setName} />
              <Button type="submit" variant="accent" isDisabled={!name.trim()}>Create project</Button>
            </form>
            {!projects.length && <p className={`cu-type-body-m ${style({ font: "body-sm", color: "neutral-subdued", margin: 0 })}`}>No projects yet.</p>}
            {projects.map(project => {
              const chats = conversations.filter(chat => project.chatIds.includes(chat.id));
              const canAdd = activeId !== null && !project.chatIds.includes(activeId) && conversations.some(chat => chat.id === activeId);
              return (
                <section key={project.id} className={`flex flex-col gap-3 rounded-lg border border-solid p-4 ${style({ borderColor: "gray-200" })}`}>
                  <div className="flex items-center gap-2">
                    <Project />
                    <h3 className={`cu-type-title ${style({ font: "title", margin: 0 })}`}>{project.name}</h3>
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    {chats.map(chat => <ActionButton key={chat.id} isQuiet onPress={() => onSelectChat(chat.id)}>{chat.title}</ActionButton>)}
                    {!chats.length && <p className={`cu-type-body-m ${style({ font: "body-sm", color: "neutral-subdued", margin: 0 })}`}>No conversations added.</p>}
                  </div>
                  {canAdd && <div><ActionButton onPress={() => setProjects(current => current.map(item => item.id === project.id && activeId !== null ? { ...item, chatIds: [...item.chatIds, activeId] } : item))}>Add current chat</ActionButton></div>}
                </section>
              );
            })}
          </>
        )}
        {view === "explore" && (
          <>
            <div className="flex flex-col gap-2">
              <h2 className={`cu-type-heading-l ${style({ font: "title-lg", margin: 0 })}`}>Explore</h2>
              <p className={`cu-type-body-m ${style({ font: "body", margin: 0 })}`}>Discover prompts for your creative workspace. Choosing one replaces the current draft.</p>
            </div>
            {suggestions.map((suggestion, index) => (
              <section key={index} className={`flex flex-col items-start gap-3 rounded-lg border border-solid p-4 ${style({ borderColor: "gray-200" })}`}>
                <h3 className={`cu-type-title ${style({ font: "title", margin: 0 })}`}>{suggestion.label}</h3>
                <Button variant="secondary" onPress={() => onUsePrompt(suggestion)}>Use prompt</Button>
              </section>
            ))}
          </>
        )}
        {view === "settings" && (
          <>
            <div className="flex flex-col gap-2">
              <h2 className={`cu-type-heading-l ${style({ font: "title-lg", margin: 0 })}`}>Settings</h2>
              <p className={`cu-type-body-m ${style({ font: "body", margin: 0 })}`}>Preferences for Crea AI only.</p>
            </div>
            <section className="flex flex-col gap-3">
              <h3 className={`cu-type-title ${style({ font: "title", margin: 0 })}`}>Chat</h3>
              <Switch isSelected={suggestionsEnabled} onChange={onSuggestionsChange}>Show prompt suggestions</Switch>
              <p className={`cu-type-body-m ${style({ font: "body-sm", color: "neutral-subdued", margin: 0 })}`}>These preferences apply to the current prototype session.</p>
            </section>
            <section className={`flex flex-col gap-2 border-0 border-t border-solid pt-4 ${style({ borderColor: "gray-200" })}`}>
              <h3 className={`cu-type-title ${style({ font: "title", margin: 0 })}`}>AI model</h3>
              <p className={`cu-type-body-m ${style({ font: "body", margin: 0 })}`}>Local demo. No AI model is connected.</p>
            </section>
          </>
        )}
      </div>
    </Container>
  );
}

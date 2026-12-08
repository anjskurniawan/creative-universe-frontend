import { useEffect, useRef, useState } from "react";
import { PromptFieldValue, type PromptFieldAttachment } from "@react-spectrum/ai";
import { demoResponse } from "./creaAI.data";
import type { ChatMessage, Conversation } from "./creaAI.types";

export function useCreaAI() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [value, setValue] = useState(() => new PromptFieldValue([]));
  const [attachments, setAttachments] = useState<PromptFieldAttachment[]>([]);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef<{ conversationId: string; messageId: string } | null>(null);
  const active = conversations.find(conversation => conversation.id === activeId);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  function resetComposer() {
    setValue(new PromptFieldValue([]));
    setAttachments([]);
  }

  function selectConversation(id: string | null) {
    if (id === activeId) return;
    setActiveId(id);
    resetComposer();
  }

  function completeResponse(stopped = false) {
    const request = pending.current;
    if (!request) return;
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
    pending.current = null;
    setPendingId(null);
    setConversations(current => current.map(conversation =>
      conversation.id === request.conversationId
        ? {
            ...conversation,
            messages: conversation.messages.map(message =>
              message.id === request.messageId
                ? { ...message, role: stopped ? "stopped" : "assistant", text: stopped ? (message.role === "streaming" ? message.text : "") : demoResponse }
                : message,
            ),
          }
        : conversation,
    ));
  }

  function submit(prompt: PromptFieldValue, files: PromptFieldAttachment[]) {
    if (pending.current) return;
    const text = prompt.toString().trim();
    if (!text && !files.length) return;

    const conversationId = activeId ?? crypto.randomUUID();
    const messageId = crypto.randomUUID();
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      text,
      attachments: files.map(file => ({
        id: String(file.id),
        name: file.file.name,
        mimeType: file.file.type,
      })),
    };
    const response: ChatMessage = { id: messageId, role: "pending", text: "Preparing a demo response…" };
    const title = text.replace(/\s+/g, " ").slice(0, 70) || files[0]?.file.name || "New chat";

    setConversations(current => {
      const existing = current.find(conversation => conversation.id === conversationId);
      const updated = existing
        ? { ...existing, messages: [...existing.messages, userMessage, response] }
        : { id: conversationId, title, messages: [userMessage, response] };
      return [updated, ...current.filter(conversation => conversation.id !== conversationId)];
    });
    setActiveId(conversationId);
    resetComposer();
    pending.current = { conversationId, messageId };
    setPendingId(conversationId);
    let offset = 0;
    function streamNext() {
      if (pending.current?.messageId !== messageId) return;
      offset = Math.min(demoResponse.length, offset + 12);
      const chunk = demoResponse.slice(0, offset);
      setConversations(current => current.map(conversation =>
        conversation.id === conversationId
          ? {
              ...conversation,
              messages: conversation.messages.map(message =>
                message.id === messageId ? { ...message, role: "streaming", text: chunk } : message,
              ),
            }
          : conversation,
      ));
      if (offset === demoResponse.length) completeResponse();
      else timer.current = setTimeout(streamNext, 65);
    }
    timer.current = setTimeout(streamNext, 600);
  }

  return {
    conversations, active, activeId, value, setValue, attachments, setAttachments,
    selectConversation, submit, stop: () => completeResponse(true),
    isGenerating: pendingId !== null && pendingId === activeId,
    isBusyElsewhere: pendingId !== null && pendingId !== activeId,
  };
}

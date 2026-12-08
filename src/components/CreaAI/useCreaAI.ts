import { useEffect, useRef, useState } from "react";
import { PromptFieldValue, type PromptFieldAttachment } from "@react-spectrum/ai";
import { createDemoResponse } from "./creaAI.data";
import type { ChatMessage, Conversation } from "./creaAI.types";

function pendingMessage(): ChatMessage {
  return { id: crypto.randomUUID(), role: "pending", text: "Preparing a demo response…" };
}

export function useCreaAI() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [value, setValue] = useState(() => new PromptFieldValue([]));
  const [attachments, setAttachments] = useState<PromptFieldAttachment[]>([]);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef<{ conversationId: string; messageId: string; responseText: string } | null>(null);
  const previewUrls = useRef(new Set<string>());
  const active = conversations.find(conversation => conversation.id === activeId);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  // Native PromptField creates local object URLs for image previews. Keep them
  // alive while either the draft or a sent message references them.
  useEffect(() => {
    const current = new Set<string>();
    for (const attachment of attachments) {
      if (attachment.image?.startsWith("blob:")) current.add(attachment.image);
    }
    for (const conversation of conversations) {
      for (const message of conversation.messages) {
        for (const attachment of message.attachments ?? []) {
          if (attachment.src?.startsWith("blob:")) current.add(attachment.src);
        }
      }
    }
    for (const url of previewUrls.current) {
      if (!current.has(url)) URL.revokeObjectURL(url);
    }
    previewUrls.current = current;
  }, [attachments, conversations]);

  useEffect(() => () => {
    for (const url of previewUrls.current) URL.revokeObjectURL(url);
    previewUrls.current.clear();
  }, []);

  function resetComposer() {
    setValue(new PromptFieldValue([]));
    setAttachments([]);
  }

  function selectConversation(id: string | null) {
    if (id === activeId && id !== null) return;
    setActiveId(id);
    resetComposer();
  }

  function updateConversation(id: string, update: (conversation: Conversation) => Conversation) {
    setConversations(current => current.map(conversation => conversation.id === id ? update(conversation) : conversation));
  }

  function cancelPending() {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
    pending.current = null;
    setPendingId(null);
  }

  function completeResponse(stopped = false) {
    const request = pending.current;
    if (!request) return;
    cancelPending();
    updateConversation(request.conversationId, conversation => ({
      ...conversation,
      messages: conversation.messages.map(message =>
        message.id === request.messageId
          ? {
              ...message,
              role: stopped ? "stopped" : "assistant",
              text: stopped ? (message.role === "streaming" ? message.text : "") : request.responseText,
            }
          : message,
      ),
    }));
  }

  function startResponse(conversationId: string, messageId: string, prompt: ChatMessage) {
    const demoResponse = createDemoResponse(prompt);
    const updatedAt = Date.now();
    updateConversation(conversationId, conversation => ({ ...conversation, updatedAt }));
    pending.current = { conversationId, messageId, responseText: demoResponse };
    setPendingId(conversationId);
    let offset = 0;

    function streamNext() {
      if (pending.current?.messageId !== messageId) return;
      offset = Math.min(demoResponse.length, offset + 12);
      const chunk = demoResponse.slice(0, offset);
      updateConversation(conversationId, conversation => ({
        ...conversation,
        messages: conversation.messages.map(message =>
          message.id === messageId ? { ...message, role: "streaming", text: chunk } : message,
        ),
      }));
      if (offset === demoResponse.length) completeResponse();
      else timer.current = setTimeout(streamNext, 65);
    }

    timer.current = setTimeout(streamNext, 600);
  }

  function submit(prompt: PromptFieldValue, files: PromptFieldAttachment[]) {
    if (pending.current) return;
    const text = prompt.toString().trim();
    if (!text && !files.length) return;

    const conversationId = activeId ?? crypto.randomUUID();
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      text,
      contexts: prompt.segments.flatMap(segment =>
        segment.type === "token" && segment.value?.type === "custom" && segment.value.valueType === "context"
          ? [segment.text]
          : [],
      ),
      attachments: files.map(file => ({
        id: String(file.id),
        name: file.file.name,
        mimeType: file.file.type,
        src: file.image || undefined,
      })),
    };
    const response = pendingMessage();
    const updatedAt = Date.now();
    const title = text.replace(/\s+/g, " ").slice(0, 70) || files[0]?.file.name || "New chat";

    setConversations(current => {
      const existing = current.find(conversation => conversation.id === conversationId);
      const updated = existing
        ? { ...existing, updatedAt, messages: [...existing.messages, userMessage, response] }
        : { id: conversationId, title, updatedAt, messages: [userMessage, response] };
      return [updated, ...current.filter(conversation => conversation.id !== conversationId)];
    });
    setActiveId(conversationId);
    resetComposer();
    startResponse(conversationId, response.id, userMessage);
  }

  function renameConversation(id: string, title: string) {
    const next = title.trim();
    if (next) updateConversation(id, conversation => ({ ...conversation, title: next }));
  }

  function togglePin(id: string) {
    updateConversation(id, conversation => ({ ...conversation, isPinned: !conversation.isPinned }));
  }

  function deleteConversation(id: string) {
    if (pending.current?.conversationId === id) cancelPending();
    setConversations(current => current.filter(conversation => conversation.id !== id));
    if (activeId === id) {
      setActiveId(null);
      resetComposer();
    }
  }

  function regenerate(messageId: string) {
    if (!active || pending.current) return;
    const last = active.messages.at(-1);
    if (last?.id !== messageId || (last.role !== "assistant" && last.role !== "stopped")) return;

    const prompt = active.messages.at(-2);
    if (!prompt || prompt.role !== "user") return;
    const response = pendingMessage();
    updateConversation(active.id, conversation => ({
      ...conversation,
      messages: [...conversation.messages.slice(0, -1), response],
    }));
    startResponse(active.id, response.id, prompt);
  }

  function editPrompt(messageId: string, text: string) {
    if (!active || pending.current) return;
    const index = active.messages.findIndex(message => message.id === messageId && message.role === "user");
    if (index < 0) return;
    const original = active.messages[index];
    const next = text.trim();
    if ((!next && !original.attachments?.length) || next === original.text) return;

    const edited: ChatMessage = { ...original, text: next, contexts: [] };
    const response = pendingMessage();
    updateConversation(active.id, conversation => ({
      ...conversation,
      messages: [
        ...conversation.messages.slice(0, index),
        edited,
        response,
      ],
    }));
    startResponse(active.id, response.id, edited);
  }

  function setFeedback(messageId: string, feedback: ChatMessage["feedback"]) {
    if (!active) return;
    updateConversation(active.id, conversation => ({
      ...conversation,
      messages: conversation.messages.map(message => message.id === messageId ? { ...message, feedback } : message),
    }));
  }

  return {
    conversations, active, activeId, value, setValue, attachments, setAttachments,
    selectConversation, submit, renameConversation, togglePin, deleteConversation,
    regenerate, editPrompt, setFeedback, stop: () => completeResponse(true),
    isGenerating: pendingId !== null && pendingId === activeId,
    isBusyElsewhere: pendingId !== null && pendingId !== activeId,
  };
}

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { Group, TextArea, TextField } from "react-aria-components";
import { Button } from "@react-spectrum/s2/Button";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { FileTrigger } from "@react-spectrum/s2/FileTrigger";
import Add from "@react-spectrum/s2/icons/Add";
import Send from "@react-spectrum/s2/icons/Send";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageAttachmentCard from "./MessageAttachmentCard";
import type { MessageAttachment } from "./messages.types";

interface MessageComposerProps {
  name: string;
  onSend: (text: string, attachments?: MessageAttachment[]) => void;
}

const composerStyle = style<{ isFocusWithin: boolean; isHovered: boolean }>({
  backgroundColor: "layer-2",
  borderRadius: "xl",
  borderStyle: "solid",
  borderWidth: 1,
  borderColor: {
    default: "gray-400",
    isHovered: "gray-600",
    isFocusWithin: "focus-ring",
  },
  outlineColor: "focus-ring",
  outlineWidth: 2,
  outlineOffset: 0,
  outlineStyle: { default: "none", isFocusWithin: "solid" },
});

const inputStyle = style({
  font: "body",
  color: "neutral",
  backgroundColor: "transparent",
  borderWidth: 0,
  outlineStyle: "none",
  padding: 0,
});

function resizeInput(input: HTMLTextAreaElement) {
  const computed = window.getComputedStyle(input);
  const lineHeight = Number.parseFloat(computed.lineHeight)
    || Number.parseFloat(computed.fontSize) * 1.5;
  input.style.height = "auto";
  const contentHeight = input.scrollHeight;
  const maxHeight = Math.ceil(lineHeight * 5);
  input.style.height = `${Math.max(Math.ceil(lineHeight), Math.min(contentHeight, maxHeight))}px`;
  input.style.overflowY = contentHeight > maxHeight ? "auto" : "hidden";
}

export default function MessageComposer({ name, onSend }: MessageComposerProps) {
  const [draft, setDraft] = useState("");
  const [attachments, setAttachments] = useState<MessageAttachment[]>([]);
  const canSend = Boolean(draft.trim() || attachments.length);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (input) resizeInput(input);
  }, [draft]);

  useLayoutEffect(() => {
    const input = inputRef.current;
    const field = input?.parentElement;
    if (!input || !field) return;

    let previousWidth = field.clientWidth;
    const observer = new ResizeObserver(() => {
      if (field.clientWidth === previousWidth) return;
      previousWidth = field.clientWidth;
      resizeInput(input);
    });
    observer.observe(field);
    return () => observer.disconnect();
  }, []);

  function send() {
    const text = draft.trim();
    if (!canSend) return;
    onSend(text, attachments);
    setDraft("");
    setAttachments([]);
    inputRef.current?.focus({ preventScroll: true });
  }

  function selectFiles(files: FileList | null) {
    if (!files?.length) return;
    const selected = Array.from(files, file => ({ id: crypto.randomUUID(), file }));
    setAttachments(current => [...current, ...selected]);
  }

  function removeAttachment(id: string) {
    setAttachments(current => current.filter(item => item.id !== id));
    inputRef.current?.focus({ preventScroll: true });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key !== "Enter"
      || event.shiftKey
      || event.nativeEvent.isComposing
      || event.nativeEvent.keyCode === 229
      || !window.matchMedia("(min-width: 48rem) and (pointer: fine)").matches
    ) return;

    event.preventDefault();
    send();
  }

  return (
    <footer className={`shrink-0 border-t border-solid px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 md:px-6 ${style({ borderColor: "gray-200" })}`}>
      <form
        className="mx-auto w-full max-w-4xl"
        onSubmit={event => { event.preventDefault(); send(); }}
      >
        <Group
          aria-label="Message composer"
          className={state => `flex min-h-12 flex-col gap-2 p-2 ${composerStyle(state)}`}
        >
          {attachments.length > 0 && (
            <ul aria-label="Selected attachments" className="m-0 flex max-h-36 min-w-0 flex-col gap-2 overflow-y-auto list-none p-0">
              {attachments.map(attachment => (
                <li key={attachment.id} className="min-w-0">
                  <MessageAttachmentCard attachment={attachment} onRemove={() => removeAttachment(attachment.id)} />
                </li>
              ))}
            </ul>
          )}
          <div className="flex min-w-0 items-end gap-1">
            <div className="shrink-0">
              <FileTrigger allowsMultiple onSelect={selectFiles}>
                <ActionButton isQuiet size="M" aria-label="Add attachments"><Add /></ActionButton>
              </FileTrigger>
            </div>
            <TextField
              aria-label={`Message ${name}`}
              value={draft}
              onChange={setDraft}
              className="min-w-0 flex-1 self-center px-1"
            >
              <TextArea
                ref={inputRef}
                rows={1}
                placeholder="Write a message..."
                onKeyDown={handleKeyDown}
                className={`block w-full resize-none ${inputStyle}`}
              />
            </TextField>
            <div className="shrink-0">
              <Button variant="accent" size="M" type="submit" aria-label="Send message" isDisabled={!canSend}>
                <Send />
              </Button>
            </div>
          </div>
        </Group>
      </form>
    </footer>
  );
}

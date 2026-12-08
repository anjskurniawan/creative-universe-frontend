import { useEffect, useRef, type Ref } from "react";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import { UserMessage } from "@react-spectrum/ai";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageComposer from "./MessageComposer";
import type { Conversation } from "./messages.types";
import { getThreadMessages } from "./messages.data";

interface MessageThreadProps {
  conversation: Conversation;
  onBack: () => void;
  headingRef: Ref<HTMLHeadingElement>;
  onSend: (text: string) => void;
}

export default function MessageThread({ conversation, onBack, onSend, headingRef }: MessageThreadProps) {
  const messages = getThreadMessages(conversation);
  const timeline = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = timeline.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [conversation.id, messages.length]);

  return (
    <div className="grid min-h-0 min-w-0 flex-1 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden">
      <header className={`flex h-14 shrink-0 items-center gap-3 border-b border-solid px-3 md:px-6 ${style({ borderColor: "gray-200" })}`}>
        <div className="md:hidden">
          <ActionButton size="M" isQuiet aria-label="Back to messages" onPress={onBack}><ChevronLeft /></ActionButton>
        </div>
        <Avatar src={conversation.avatarSrc} size={32} alt="" />
        <div className="min-w-0">
          <h2 ref={headingRef} tabIndex={-1} className={`truncate ${style({ font: "title-sm", margin: 0 })}`}>{conversation.name}</h2>
          <p className={style({ font: "detail", color: "gray-700", margin: 0 })}>{conversation.isGroup ? (conversation.memberIds ? `${conversation.memberIds.length + 1} members` : "Group conversation") : "Direct message"}</p>
        </div>
      </header>
      <div ref={timeline} tabIndex={0} className={`min-h-0 min-w-0 overflow-x-hidden overflow-y-auto px-4 py-6 md:overscroll-contain md:px-6 ${style({ outlineColor: "focus-ring", outlineStyle: { default: "none", ":focus-visible": "solid" }, outlineWidth: 2, outlineOffset: -2 })}`} role="log" aria-label={`Messages with ${conversation.name}`} aria-live="polite">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-5">
          {messages.length === 0 ? (
            <p className={`m-0 py-6 text-center ${style({ font: "body-sm", color: "neutral-subdued" })}`}>
              {conversation.isGroup ? "Group created. Send the first message." : `Start a conversation with ${conversation.name}.`}
            </p>
          ) : <div className="flex items-center gap-3">
            <span aria-hidden="true" className={`h-px flex-1 ${style({ backgroundColor: "gray-200" })}`} />
            <span className={style({ font: "detail", color: "gray-700" })}>Conversation history</span>
            <span aria-hidden="true" className={`h-px flex-1 ${style({ backgroundColor: "gray-200" })}`} />
          </div>}
          {messages.map(message => (
            <div key={message.id} className={`flex items-start gap-2 ${message.isOwn ? "justify-end" : "justify-start"}`}>
              {!message.isOwn && <Avatar src={conversation.avatarSrc} size={32} alt="" />}
              <div className={`flex min-w-0 max-w-[85%] flex-col gap-1 md:max-w-[75%] ${message.isOwn ? "items-end" : "items-start"}`}>
                <div className={style({ font: "detail", color: "gray-700" })}>{message.isOwn ? "You" : message.sender} · {message.time}</div>
                <div className="min-w-0 max-w-full">
                  <UserMessage><span className="whitespace-pre-wrap [overflow-wrap:anywhere]">{message.text}</span></UserMessage>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <MessageComposer name={conversation.name} onSend={onSend} />
    </div>
  );
}

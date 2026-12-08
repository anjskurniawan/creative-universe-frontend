import {
  Alert, AttachmentGrid, AttachmentGridItem, AttachmentPreview, MessageFeedback, ResponseStatus, ResponseStatusTitle,
  Thread, ThreadItem, UserMessage,
} from "@react-spectrum/ai";
import { cc } from "@react-spectrum/ai/loader";
import { prose } from "@react-spectrum/ai/style" with { type: "macro" };
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import Copy from "@react-spectrum/s2/icons/Copy";
import type { ChatMessage } from "./creaAI.types";

async function copyResponse(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    ToastQueue.info("Response copied.", { timeout: 3000 });
  } catch {
    ToastQueue.info("Could not copy the response.", { timeout: 5000 });
  }
}

interface ChatThreadProps {
  messages: ChatMessage[];
  isBusy: boolean;
  onEdit: (message: ChatMessage) => void;
  onRegenerate: (id: string) => void;
  onFeedback: (id: string, feedback: ChatMessage["feedback"]) => void;
}

export default function ChatThread({ messages, isBusy, onEdit, onRegenerate, onFeedback }: ChatThreadProps) {
  const lastId = messages.at(-1)?.id;
  return (
    <Thread items={messages} aria-label="Crea AI conversation">
      {message => (
        <ThreadItem
          id={message.id}
          textValue={message.text || message.attachments?.map(file => file.name).join(", ") || "Response stopped."}
          isStreaming={message.role === "pending" || message.role === "streaming" ? true : message.role === "user" ? undefined : false}
        >
          {message.role === "user" ? (
            <>
            <UserMessage>
              <div className="flex min-w-0 flex-col gap-2">
                {message.attachments?.length ? (
                  <AttachmentGrid aria-label="Attached files">
                    {message.attachments.map(file => (
                      <AttachmentGridItem key={file.id} id={file.id} textValue={file.name} aria-label={file.name}>
                        <AttachmentPreview mimeType={file.mimeType} />
                      </AttachmentGridItem>
                    ))}
                  </AttachmentGrid>
                ) : null}
                {message.text && <div className="whitespace-pre-wrap break-words">{message.text}</div>}
                {message.attachments?.length ? (
                  <ul className="m-0 list-none p-0 text-xs" aria-label="File names">
                    {message.attachments.map(file => <li key={file.id} className="break-words">{file.name}</li>)}
                  </ul>
                ) : null}
              </div>
            </UserMessage>
            <div className="flex justify-end">
              <ActionButton isQuiet size="S" isDisabled={isBusy} onPress={() => onEdit(message)}>Edit</ActionButton>
            </div>
            </>
          ) : message.role === "pending" ? (
            <ResponseStatus status="pending">
              <ResponseStatusTitle pixelLoader={cc}>{message.text}</ResponseStatusTitle>
            </ResponseStatus>
          ) : message.role === "streaming" ? (
            <div className={prose()}><p>{message.text}</p></div>
          ) : message.role === "stopped" ? (
            <>
              {message.text && <div className={prose()}><p>{message.text}</p></div>}
              <Alert variant="neutral">Response stopped.</Alert>
              {message.id === lastId && <ActionButton isQuiet size="S" isDisabled={isBusy} onPress={() => onRegenerate(message.id)}>Regenerate</ActionButton>}
            </>
          ) : (
            <>
              <div className={prose()}><p>{message.text}</p></div>
              <div className="flex items-center gap-2">
                <ActionButton isQuiet size="S" aria-label="Copy response" onPress={() => void copyResponse(message.text)}>
                  <Copy />
                </ActionButton>
                <MessageFeedback size="S" value={message.feedback ?? null} onChange={feedback => onFeedback(message.id, feedback)} />
                {message.id === lastId && <ActionButton isQuiet size="S" isDisabled={isBusy} onPress={() => onRegenerate(message.id)}>Regenerate</ActionButton>}
              </div>
            </>
          )}
        </ThreadItem>
      )}
    </Thread>
  );
}

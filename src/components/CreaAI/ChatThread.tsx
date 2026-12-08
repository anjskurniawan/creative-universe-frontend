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

export default function ChatThread({ messages }: { messages: ChatMessage[] }) {
  return (
    <Thread items={messages} aria-label="Crea AI conversation">
      {message => (
        <ThreadItem
          id={message.id}
          textValue={message.text || message.attachments?.map(file => file.name).join(", ")}
          isStreaming={message.role === "streaming"}
        >
          {message.role === "user" ? (
            <UserMessage>
              <div className="flex min-w-0 flex-col gap-2">
                {message.attachments?.length ? (
                  <AttachmentGrid aria-label="Attached files">
                    {message.attachments.map(file => (
                      <AttachmentGridItem key={file.id} id={file.id} textValue={file.name} aria-label={file.name}>
                        <AttachmentPreview mimeType={file.mimeType} slot="thumbnail" />
                      </AttachmentGridItem>
                    ))}
                  </AttachmentGrid>
                ) : null}
                {message.text && <div className="whitespace-pre-wrap break-words">{message.text}</div>}
              </div>
            </UserMessage>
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
            </>
          ) : (
            <>
              <div className={prose()}><p>{message.text}</p></div>
              <div className="flex items-center gap-2">
                <ActionButton isQuiet size="S" aria-label="Copy response" onPress={() => void copyResponse(message.text)}>
                  <Copy />
                </ActionButton>
                <MessageFeedback size="S" />
              </div>
            </>
          )}
        </ThreadItem>
      )}
    </Thread>
  );
}

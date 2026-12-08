import {
  Alert, MessageFeedback, ResponseStatus, ResponseStatusTitle,
  Thread, ThreadItem, UserMessage,
} from "@react-spectrum/ai";
import { cc } from "@react-spectrum/ai/loader";
import { prose } from "@react-spectrum/ai/style" with { type: "macro" };
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import Copy from "@react-spectrum/s2/icons/Copy";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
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
          styles={message.role === "user" ? style({ display: "flex", justifyContent: "end" }) : undefined}
        >
          {message.role === "user" ? (
            <UserMessage>
              <div className="flex min-w-0 flex-col gap-2">
                {message.attachments?.length ? (
                  <ul aria-label="Attached files" className="m-0 list-none p-0">
                    {message.attachments.map(file => <li key={file.id} className="break-words">{file.name}</li>)}
                  </ul>
                ) : null}
                {message.text && <div className="whitespace-pre-wrap break-words">{message.text}</div>}
              </div>
            </UserMessage>
          ) : message.role === "pending" ? (
            <ResponseStatus status="pending">
              <ResponseStatusTitle pixelLoader={cc}>{message.text}</ResponseStatusTitle>
            </ResponseStatus>
          ) : message.role === "stopped" ? (
            <Alert variant="neutral">{message.text}</Alert>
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

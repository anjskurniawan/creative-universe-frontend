import {
  Attachment, AttachmentPreview, AttachFileMenuItem, InsertMenuButton,
  PromptField, PromptFieldAttachmentList, PromptFieldSubmitButton,
  PromptFieldToolbar, PromptTokenField, PromptToken, InsertTokenMenuItem, InsertTextMenuItem,
  type PromptFieldAttachment, type PromptFieldValue,
} from "@react-spectrum/ai";
import type { ComponentRef, RefObject } from "react";
import { commands, contextToken, renderCompletions, type PromptContext } from "@/components/PromptContext";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface ChatComposerProps {
  value: PromptFieldValue;
  contexts: readonly PromptContext[];
  promptRef: RefObject<ComponentRef<typeof PromptField> | null>;
  attachments: PromptFieldAttachment[];
  onChange: (value: PromptFieldValue) => void;
  onAttachmentsChange: (attachments: PromptFieldAttachment[]) => void;
  onSubmit: (value: PromptFieldValue, attachments: PromptFieldAttachment[]) => void;
  onStop: () => void;
  isGenerating: boolean;
  isBusyElsewhere: boolean;
}

export default function ChatComposer({
  value, contexts, promptRef, attachments, onChange, onAttachmentsChange, onSubmit, onStop, isGenerating, isBusyElsewhere,
}: ChatComposerProps) {
  return (
    <PromptField
      ref={promptRef}
      styles={style({ width: "full" })}
      value={value}
      onChange={onChange}
      attachments={attachments}
      onAttachmentsChange={onAttachmentsChange}
      acceptedAttachmentTypes={["image/*", "application/pdf", "text/*", "application/zip", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"]}
      isGenerating={isGenerating || isBusyElsewhere}
      onSubmit={onSubmit}
      onStop={onStop}
      aiDisclaimer={
        <span className="block pt-3">
          {isBusyElsewhere
            ? "Another conversation is generating a demo response. Stop it before sending a new prompt."
            : "Prototype only. No data is sent to an AI service."}
        </span>
      }
    >
      <PromptFieldAttachmentList>
        {attachment => (
          <Attachment id={attachment.id} textValue={attachment.file.name}>
            <AttachmentPreview mimeType={attachment.file.type} src={attachment.image} />
          </Attachment>
        )}
      </PromptFieldAttachmentList>
      <PromptTokenField
        placeholder="Ask Crea AI anything…"
        completionTrigger={/(?<=^|\s)[@/]/}
        renderCompletions={(filterValue, valueType) => renderCompletions(filterValue, valueType, contexts)}
      >
        {token => <PromptToken token={token}>{token.text}</PromptToken>}
      </PromptTokenField>
      <PromptFieldToolbar>
        <InsertMenuButton>
          <AttachFileMenuItem id="attach" />
          {contexts.map(context => (
            <InsertTokenMenuItem key={context.id} id={`context-${context.id}`} token={contextToken(context)}>
              {context.label}
            </InsertTokenMenuItem>
          ))}
          {commands.map(command => (
            <InsertTextMenuItem key={command.id} id={`command-${command.id}`} text={command.text}>
              {command.label}
            </InsertTextMenuItem>
          ))}
        </InsertMenuButton>
        <PromptFieldSubmitButton />
      </PromptFieldToolbar>
    </PromptField>
  );
}

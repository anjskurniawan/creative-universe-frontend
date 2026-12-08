import {
  Attachment, AttachmentPreview, AttachFileMenuItem, InsertMenuButton,
  PromptField, PromptFieldAttachmentList, PromptFieldSubmitButton,
  PromptFieldToolbar, PromptTokenField, type PromptFieldAttachment, type PromptFieldValue,
} from "@react-spectrum/ai";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface ChatComposerProps {
  value: PromptFieldValue;
  attachments: PromptFieldAttachment[];
  onChange: (value: PromptFieldValue) => void;
  onAttachmentsChange: (attachments: PromptFieldAttachment[]) => void;
  onSubmit: (value: PromptFieldValue, attachments: PromptFieldAttachment[]) => void;
  onStop: () => void;
  isGenerating: boolean;
  isBusyElsewhere: boolean;
}

export default function ChatComposer({
  value, attachments, onChange, onAttachmentsChange, onSubmit, onStop, isGenerating, isBusyElsewhere,
}: ChatComposerProps) {
  return (
    <PromptField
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
      <PromptTokenField placeholder="Ask Crea AI anything…" />
      <PromptFieldToolbar>
        <InsertMenuButton><AttachFileMenuItem /></InsertMenuButton>
        <PromptFieldSubmitButton />
      </PromptFieldToolbar>
    </PromptField>
  );
}

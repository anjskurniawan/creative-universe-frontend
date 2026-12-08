import {
  AttachmentPreview, LightboxCarousel, LightboxItem, LightboxItems,
  LightboxPicker, LightboxPickerItem,
} from "@react-spectrum/ai";
import { Image } from "@react-spectrum/s2";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { ChatAttachment } from "./creaAI.types";

export default function AttachmentLightbox({ attachments }: { attachments: ChatAttachment[] }) {
  return (
    <LightboxCarousel aria-label="Attachment preview">
      <LightboxPicker aria-label="Choose attachment" items={attachments}>
        {attachment => (
          <LightboxPickerItem id={attachment.id} aria-label={attachment.name}>
            <div className={style({
              display: "flex", alignItems: "center", justifyContent: "center",
              width: 64, height: 64, backgroundColor: "gray-100", borderRadius: "lg",
            })}>
              <AttachmentPreview mimeType={attachment.mimeType} src={attachment.src} alt="" />
            </div>
          </LightboxPickerItem>
        )}
      </LightboxPicker>
      <LightboxItems>
        {attachments.map(attachment => (
          <LightboxItem key={attachment.id} id={attachment.id}>
            {attachment.src ? (
              <Image src={attachment.src} alt={attachment.name} />
            ) : (
              <div className={style({
                display: "flex", flexDirection: "column", alignItems: "center",
                gap: 12, font: "body", color: "white",
              })}>
                <div className={style({ backgroundColor: "gray-100", borderRadius: "lg", padding: 16 })}>
                  <AttachmentPreview mimeType={attachment.mimeType} />
                </div>
                <span className="max-w-full break-all text-center">{attachment.name}</span>
                <span>{attachment.mimeType || "File"}</span>
              </div>
            )}
          </LightboxItem>
        ))}
      </LightboxItems>
    </LightboxCarousel>
  );
}

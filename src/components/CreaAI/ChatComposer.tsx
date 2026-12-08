import {
  Attachment, AttachmentPreview, AttachFileMenuItem, InsertMenuButton, LightboxTrigger,
  PromptField, PromptFieldAttachmentList, PromptFieldSubmitButton,
  PromptFieldToolbar, PromptTokenField, PromptToken, InsertTokenMenuItem, InsertTextMenuItem,
  type PromptFieldAttachment, type PromptFieldValue,
} from "@react-spectrum/ai";
import { useState, type ComponentRef, type RefObject } from "react";
import { Header, Heading, Menu, MenuItem, MenuSection, SubmenuTrigger, Text } from "@react-spectrum/s2/Menu";
import Data from "@react-spectrum/s2/icons/Data";
import Plugin from "@react-spectrum/s2/icons/Plugin";
import Prompt from "@react-spectrum/s2/icons/Prompt";
import {
  commands, contextToken, createSuggestionValue, PromptSuggestions, renderCompletions,
  type PromptContext, type PromptSuggestion,
} from "@/components/PromptContext";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import AttachmentLightbox from "./AttachmentLightbox";
import motion from "./ChatComposer.module.css";

interface ChatComposerProps {
  value: PromptFieldValue;
  contexts: readonly PromptContext[];
  suggestions: readonly PromptSuggestion[];
  showWelcomeHeading: boolean;
  suggestionsEnabled: boolean;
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
  value, contexts, suggestions, showWelcomeHeading, suggestionsEnabled, promptRef, attachments, onChange, onAttachmentsChange, onSubmit, onStop, isGenerating, isBusyElsewhere,
}: ChatComposerProps) {
  const [isPromptActive, setPromptActive] = useState(false);
  const showSuggestions = suggestionsEnabled && isPromptActive && !isGenerating && !isBusyElsewhere;
  const showHeading = showWelcomeHeading && (!isPromptActive || !suggestionsEnabled);

  function selectSuggestion(suggestion: PromptSuggestion) {
    onChange(createSuggestionValue(suggestion));
    promptRef.current?.focus();
  }

  return (
    <div
      className="flex min-w-0 shrink-0 flex-col"
      onFocusCapture={event => {
        if (event.target.isContentEditable) setPromptActive(true);
      }}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPromptActive(false);
      }}
    >
      <div
        className={`grid ${showWelcomeHeading ? "" : motion.collapsible}`}
        data-open={showSuggestions}
      >
        <div className={`grid min-h-0 ${showWelcomeHeading ? "" : motion.clip}`}>
          {showWelcomeHeading && (
            <div
              className={`${motion.layer} self-end pb-6`}
              data-visible={showHeading}
              inert={!showHeading}
              aria-hidden={!showHeading}
            >
              <h2 className={`text-center cu-type-heading-xl ${style({ font: "title-lg", margin: 0 })}`}>How can I help you?</h2>
            </div>
          )}
          <div
            className={`${motion.layer} min-w-0 self-end pb-3`}
            data-visible={showSuggestions}
            inert={!showSuggestions}
            aria-hidden={!showSuggestions}
          >
            <PromptSuggestions suggestions={suggestions} onSelect={selectSuggestion} />
          </div>
        </div>
      </div>
      <PromptField
        ref={promptRef}
        styles={style({ width: "full" })}
        value={value}
        onChange={onChange}
        attachments={attachments}
        onAttachmentsChange={onAttachmentsChange}
        acceptedAttachmentTypes={["*/*"]}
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
        {attachments.length > 0 && (
          <LightboxTrigger>
            <PromptFieldAttachmentList>
              {attachment => (
                <Attachment id={attachment.id} textValue={attachment.file.name}>
                  <AttachmentPreview mimeType={attachment.file.type} src={attachment.image} />
                </Attachment>
              )}
            </PromptFieldAttachmentList>
            <AttachmentLightbox attachments={attachments.map(attachment => ({
              id: attachment.id,
              name: attachment.file.name,
              mimeType: attachment.file.type,
              src: attachment.image || undefined,
            }))} />
          </LightboxTrigger>
        )}
        <PromptTokenField
          placeholder="Ask Crea AI anything…"
          completionTrigger={/(?<=^|\s)[@/]/}
          renderCompletions={(filterValue, valueType) => renderCompletions(filterValue, valueType, contexts)}
        >
          {token => <PromptToken token={token}>{token.text}</PromptToken>}
        </PromptTokenField>
        <PromptFieldToolbar>
          <InsertMenuButton>
            <AttachFileMenuItem />
            <SubmenuTrigger>
              <MenuItem>
                <Prompt />
                <Text>Commands</Text>
              </MenuItem>
              <Menu>
                {commands.map(command => (
                  <InsertTextMenuItem key={command.id} id={command.id} text={command.text}>
                    <Prompt />
                    <Text slot="label">{command.label}</Text>
                    <Text slot="description">{command.id === "summarize"
                      ? "Summarize source material"
                      : command.id === "review"
                        ? "Review the selected context"
                        : "Create a plan"}</Text>
                  </InsertTextMenuItem>
                ))}
              </Menu>
            </SubmenuTrigger>
            <SubmenuTrigger>
              <MenuItem>
                <Plugin />
                <Text>Skills</Text>
              </MenuItem>
              <Menu>
                <InsertTokenMenuItem
                  id="docx"
                  token={{ type: "token", text: "/docx", value: { type: "custom", anchor: "/", valueType: "skill", data: { id: "docx" } } }}
                >
                  <Plugin />
                  <Text slot="label">/docx</Text>
                  <Text slot="description">Word document prompt (demo)</Text>
                </InsertTokenMenuItem>
                <InsertTokenMenuItem
                  id="pptx"
                  token={{ type: "token", text: "/pptx", value: { type: "custom", anchor: "/", valueType: "skill", data: { id: "pptx" } } }}
                >
                  <Plugin />
                  <Text slot="label">/pptx</Text>
                  <Text slot="description">Slide deck prompt (demo)</Text>
                </InsertTokenMenuItem>
              </Menu>
            </SubmenuTrigger>
            <SubmenuTrigger>
              <MenuItem>
                <Data />
                <Text>Reference an object</Text>
              </MenuItem>
              <Menu>
                <MenuSection>
                  <Header><Heading>Workspace</Heading></Header>
                  {contexts.map(context => (
                    <InsertTokenMenuItem key={context.id} id={context.id} token={contextToken(context)}>
                      {context.label}
                    </InsertTokenMenuItem>
                  ))}
                </MenuSection>
              </Menu>
            </SubmenuTrigger>
          </InsertMenuButton>
          <PromptFieldSubmitButton />
        </PromptFieldToolbar>
      </PromptField>
    </div>
  );
}

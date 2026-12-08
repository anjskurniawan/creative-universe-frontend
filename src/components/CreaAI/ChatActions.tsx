import { useState } from "react";
import { ActionMenu, MenuItem, Text } from "@react-spectrum/s2/ActionMenu";
import { AlertDialog } from "@react-spectrum/s2/AlertDialog";
import { Dialog, Heading, Content, ButtonGroup, Button } from "@react-spectrum/s2/Dialog";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import PinOn from "@react-spectrum/s2/icons/PinOn";
import PinOff from "@react-spectrum/s2/icons/PinOff";
import Delete from "@react-spectrum/s2/icons/Delete";
import type { ChatMessage, Conversation, ConversationAction } from "./creaAI.types";

interface ChatActionsProps {
  size?: "S" | "M";
  conversation: Conversation;
  onAction: (action: ConversationAction, conversation: Conversation) => void;
}

export function ChatActions({ conversation, onAction, size = "M" }: ChatActionsProps) {
  const PinIcon = conversation.isPinned ? PinOff : PinOn;

  return (
    <ActionMenu isQuiet size={size} aria-label={`Actions for ${conversation.title}`}>
      <MenuItem id="rename" onAction={() => onAction("rename", conversation)}>Rename</MenuItem>
      <MenuItem id="pin" onAction={() => onAction("pin", conversation)}>
        <PinIcon />
        <Text slot="label">{conversation.isPinned ? "Unpin" : "Pin"}</Text>
      </MenuItem>
      <MenuItem id="delete" onAction={() => onAction("delete", conversation)}>
        <Delete />
        <Text slot="label">Delete</Text>
      </MenuItem>
    </ActionMenu>
  );
}

export function RenameChatDialog({ conversation, onSave, onClose }: {
  conversation: Conversation;
  onSave: (title: string) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(conversation.title);
  const canSave = Boolean(title.trim()) && title.trim() !== conversation.title;

  return (
    <Dialog size="S">
      <Heading slot="title">Rename chat</Heading>
      <Content>
        <TextField autoFocus label="Chat title" value={title} onChange={setTitle} />
      </Content>
      <ButtonGroup>
        <Button variant="secondary" onPress={onClose}>Cancel</Button>
        <Button variant="accent" isDisabled={!canSave} onPress={() => onSave(title)}>Save</Button>
      </ButtonGroup>
    </Dialog>
  );
}

export function DeleteChatDialog({ conversation, onDelete }: {
  conversation: Conversation;
  onDelete: () => void;
}) {
  return (
    <AlertDialog
      variant="destructive"
      title="Delete chat?"
      cancelLabel="Cancel"
      primaryActionLabel="Delete"
      autoFocusButton="cancel"
      onPrimaryAction={onDelete}
    >
      This will permanently remove “{conversation.title}” and all of its messages from this prototype.
    </AlertDialog>
  );
}

export function EditPromptDialog({ message, onSave, onClose }: {
  message: ChatMessage;
  onSave: (text: string) => void;
  onClose: () => void;
}) {
  const [text, setText] = useState(message.text);
  const canSave = Boolean(text.trim() || message.attachments?.length) && text.trim() !== message.text;

  return (
    <Dialog size="M">
      <Heading slot="title">Edit prompt</Heading>
      <Content>
        <div className="flex flex-col gap-4">
          <TextArea autoFocus label="Prompt" value={text} onChange={setText} />
          <p>Submitting will replace this prompt and all subsequent responses and messages. Attached file references are retained.</p>
        </div>
      </Content>
      <ButtonGroup>
        <Button variant="secondary" onPress={onClose}>Cancel</Button>
        <Button variant="accent" isDisabled={!canSave} onPress={() => onSave(text)}>Save and submit</Button>
      </ButtonGroup>
    </Dialog>
  );
}

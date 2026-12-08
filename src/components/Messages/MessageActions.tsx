import { ActionMenu, MenuItem, Text } from "@react-spectrum/s2/ActionMenu";
import { Button } from "react-aria-components";
import Archive from "@react-spectrum/s2/icons/Archive";
import Delete from "@react-spectrum/s2/icons/Delete";
import PinOn from "@react-spectrum/s2/icons/PinOn";
import PinOff from "@react-spectrum/s2/icons/PinOff";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { Conversation, ConversationAction } from "./messages.types";

interface MessageActionsProps {
  item: Conversation;
  onAction: (action: ConversationAction) => void;
}

function getActions(item: Conversation) {
  const pin = { id: "pin" as const, label: item.isPinned ? "Unpin" : "Pin", Icon: item.isPinned ? PinOff : PinOn };
  const archive = { id: "archive" as const, label: item.isArchived ? "Unarchive" : "Archive", Icon: Archive };
  const remove = { id: "delete" as const, label: "Delete", Icon: Delete };
  return item.isArchived ? [archive, remove] : [pin, archive, remove];
}

const railStyle = style({
  font: "ui-xs",
  outlineColor: "focus-ring",
  outlineStyle: { default: "none", ":focus-visible": "solid" },
  outlineWidth: 2,
  outlineOffset: -2,
});
const pinStyle = style<{ isPressed: boolean }>({
  backgroundColor: { default: "gray-200", isPressed: "gray-300" },
  color: "neutral",
});
const archiveStyle = style<{ isPressed: boolean }>({
  backgroundColor: { default: "gray-300", isPressed: "gray-400" },
  color: "neutral",
});
const deleteStyle = style<{ isPressed: boolean }>({
  backgroundColor: { default: "negative", isPressed: "red-900" },
  color: "white",
});

export const ACTION_WIDTH = 64;

export function MessageActionMenu({ item, onAction }: MessageActionsProps) {
  return (
    <ActionMenu isQuiet size="M" aria-label={`More actions for ${item.name}`}>
      {getActions(item).map(({ id, label, Icon }) => (
        <MenuItem key={id} id={id} textValue={label} onAction={() => onAction(id)}>
          <Icon />
          <Text slot="label">{label}</Text>
        </MenuItem>
      ))}
    </ActionMenu>
  );
}

export function MessageActions({ item, onAction }: MessageActionsProps) {
  return (
    <>
      {getActions(item).map(({ id, label, Icon }) => (
        <Button
          key={id}
          aria-label={`${label} ${item.name}`}
          onPress={() => onAction(id)}
          style={{ width: ACTION_WIDTH }}
          className={state => `flex shrink-0 flex-col items-center justify-center gap-1 ${railStyle} ${id === "delete" ? deleteStyle(state) : id === "pin" ? pinStyle(state) : archiveStyle(state)}`}
        >
          <Icon styles={iconStyle({ size: "L" })} />
          <span>{label}</span>
        </Button>
      ))}
    </>
  );
}

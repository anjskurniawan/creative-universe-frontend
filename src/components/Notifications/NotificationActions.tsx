import { ActionMenu, MenuItem } from "@react-spectrum/s2/ActionMenu";

interface NotificationActionsProps {
  isRead: boolean;
  name: string;
  onToggleRead: () => void;
  onDismiss: () => void;
}

export default function NotificationActions({isRead, name, onToggleRead, onDismiss}: NotificationActionsProps) {
  return (
    <ActionMenu size="M" isQuiet align="end" aria-label={`Actions for ${name}`}>
      <MenuItem id="read" onAction={onToggleRead}>
        {isRead ? "Mark as unread" : "Mark as read"}
      </MenuItem>
      <MenuItem id="dismiss" onAction={onDismiss}>Dismiss</MenuItem>
    </ActionMenu>
  );
}

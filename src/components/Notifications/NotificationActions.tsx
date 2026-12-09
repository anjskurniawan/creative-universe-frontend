import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { ActionMenu } from "@react-spectrum/s2/ActionMenu";
import { Menu, MenuItem, MenuTrigger } from "@react-spectrum/s2/Menu";
import More from "@react-spectrum/s2/icons/More";
import "./NotificationActions.css";

interface NotificationActionsProps {
  isRead: boolean;
  size?: "S" | "M";
  isCompact?: boolean;
  name: string;
  onToggleRead: () => void;
  onDismiss: () => void;
}

export default function NotificationActions({isRead, name, size = "M", isCompact = false, onToggleRead, onDismiss}: NotificationActionsProps) {
  const label = `Actions for ${name}`;
  const items = (
    <>
      <MenuItem id="read" onAction={onToggleRead}>
        {isRead ? "Mark as unread" : "Mark as read"}
      </MenuItem>
      <MenuItem id="dismiss" onAction={onDismiss}>
        {isCompact ? "Dismiss this notification" : "Dismiss"}
      </MenuItem>
    </>
  );

  if (isCompact) {
    return (
      <MenuTrigger align="end">
        <ActionButton size={size} isQuiet aria-label={label}>
          <More />
        </ActionButton>
        <Menu UNSAFE_className="notification-actions-menu ">{items}</Menu>
      </MenuTrigger>
    );
  }

  return (
    <ActionMenu size={size} isQuiet align="end" aria-label={label}>
      {items}
    </ActionMenu>
  );
}

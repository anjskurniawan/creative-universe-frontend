import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { ActionMenu } from "@react-spectrum/s2/ActionMenu";
import { Menu, MenuItem, MenuTrigger } from "@react-spectrum/s2/Menu";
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
        <ActionButton size={size} isQuiet UNSAFE_className="morebutton " aria-label={`More actions for ${name}`}>
          {/* Legacy Spectrum artwork from the owner's inspected Adobe reference. */}
          <svg className="spectrum-Icon spectrum-Icon--sizeS" viewBox="0 0 36 36" focusable="false" aria-hidden="true">
            <circle cx="18" cy="18" r="4.1" />
            <circle cx="30" cy="18" r="4.1" />
            <circle cx="6" cy="18" r="4.1" />
          </svg>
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

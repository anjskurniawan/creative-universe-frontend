import AppLauncher from "./AppLauncher";
import MessageMenu from "@/components/Messages";
import NotificationMenu from "@/components/Notifications";

import type { UtilityAction } from "./navbar.types";

interface UtilityActionsProps {
  onAction?: (action: UtilityAction) => void;
}

export default function UtilityActions({ onAction }: UtilityActionsProps) {
  return (
    <div className="navbar-utilities flex items-center gap-0.5">
      <NotificationMenu onPress={() => onAction?.("notifications")} />
      <MessageMenu onPress={() => onAction?.("messages")} />
      <AppLauncher onPress={() => onAction?.("apps")} />
    </div>
  );
}

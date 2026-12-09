import AppLauncher from "./AppLauncher";
import MessagesPopover from "@/components/Messages";
import NotificationPopover from "@/components/Notifications";

export type UtilityAction = "apps" | "messages" | "notifications";

interface UtilityActionsProps {
  onAction?: (action: UtilityAction) => void;
}

export default function UtilityActions({ onAction }: UtilityActionsProps) {
  return (
    <div className="navbar-utility-actions flex items-center gap-0.5">
      <NotificationPopover onPress={() => onAction?.("notifications")} />
      <MessagesPopover onPress={() => onAction?.("messages")} />
      <AppLauncher onPress={() => onAction?.("apps")} />
    </div>
  );
}

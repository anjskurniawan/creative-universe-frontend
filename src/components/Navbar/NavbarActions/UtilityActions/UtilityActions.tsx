import AppLauncher from "./AppLauncher";
import Messages from "@/components/Messages";
import NotificationCenter from "@/components/Notifications";

export type UtilityAction = "apps" | "messages" | "notifications";

interface UtilityActionsProps {
  onAction?: (action: UtilityAction) => void;
}

export default function UtilityActions({ onAction }: UtilityActionsProps) {
  return (
    <div className="navbar-utility-actions flex items-center gap-0.5">
      <NotificationCenter onPress={() => onAction?.("notifications")} />
      <Messages onPress={() => onAction?.("messages")} />
      <AppLauncher onPress={() => onAction?.("apps")} />
    </div>
  );
}

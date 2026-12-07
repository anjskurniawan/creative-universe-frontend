import AppLauncher from "./AppLauncher";
import Inbox from "./Inbox";
import NotificationCenter from "./NotificationCenter";

export type UtilityAction = "apps" | "inbox" | "notifications";

interface UtilityActionsProps {
  onAction?: (action: UtilityAction) => void;
}

export default function UtilityActions({ onAction }: UtilityActionsProps) {
  return (
    <div className="flex items-center gap-0.5">
      <AppLauncher onPress={() => onAction?.("apps")} />
      <Inbox onPress={() => onAction?.("inbox")} />
      <NotificationCenter onPress={() => onAction?.("notifications")} />
    </div>
  );
}

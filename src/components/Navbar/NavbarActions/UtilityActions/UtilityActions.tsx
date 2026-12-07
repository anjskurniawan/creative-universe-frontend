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
      <NotificationCenter onPress={() => onAction?.("notifications")} />
      <Inbox onPress={() => onAction?.("inbox")} />
      <AppLauncher onPress={() => onAction?.("apps")} />
    </div>
  );
}

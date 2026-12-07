import AppsLauncher from "./AppsLauncher";
import Inbox from "./Inbox";
import Notifications from "./Notifications";
import UserProfile from "./UserProfile";

export type NavbarAction = "apps" | "inbox" | "notifications" | "profile";

interface NavbarActionsProps {
  avatarSrc?: string;
  onAction?: (action: NavbarAction) => void;
}

export default function NavbarActions({
  avatarSrc,
  onAction,
}: NavbarActionsProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-0.5">
        <AppsLauncher onPress={() => onAction?.("apps")} />
        <Inbox onPress={() => onAction?.("inbox")} />
        <Notifications onPress={() => onAction?.("notifications")} />
      </div>

      <UserProfile
        avatarSrc={avatarSrc}
        onPress={() => onAction?.("profile")}
      />
    </div>
  );
}

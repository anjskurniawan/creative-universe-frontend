import UtilityActions from "./UtilityActions";
import type { NavbarAction } from "./navbar.types";
import AccountMenu from "./AccountMenu";

interface NavbarActionsProps {
  avatarSrc?: string;
  onAction?: (action: NavbarAction) => void;
}

export default function NavbarActions({
  avatarSrc,
  onAction,
}: NavbarActionsProps) {
  return (
    <div className="navbar-actions flex items-center gap-3">
      <UtilityActions onAction={onAction} />
      <AccountMenu
        avatarSrc={avatarSrc}
        onPress={() => onAction?.("profile")}
      />
    </div>
  );
}

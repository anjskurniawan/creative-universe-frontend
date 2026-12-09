import AccountIdentity from "./AccountIdentity";
import AccountActions from "./AccountActions";
import type { AccountAction } from "./account.types";
import styles from "./AccountMenu.module.css";

interface AccountDrawerProps {
  name: string;
  email: string;
  division: string;
  avatarSrc: string;
  isDarkMode: boolean;
  onDarkModeChange: (value: boolean) => void;
  onAction: (key: AccountAction) => void;
}

export default function AccountDrawer({
  name, email, division, avatarSrc, isDarkMode, onDarkModeChange, onAction,
}: AccountDrawerProps) {
  return (
    <div className={`account-drawer-body ${styles["account-drawer-body"]}`}>
      <AccountIdentity variant="mobile" name={name} email={email} division={division} avatarSrc={avatarSrc} />
      <AccountActions variant="mobile" isDarkMode={isDarkMode} onDarkModeChange={onDarkModeChange} onAction={onAction} />
    </div>
  );
}

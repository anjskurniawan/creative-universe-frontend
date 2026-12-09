import AccountIdentity from "./AccountIdentity";
import AccountActions from "./AccountActions";
import type { AccountAction } from "./account.types";
import styles from "./AccountMenu.module.css";

interface AccountContentProps {
  name: string;
  email: string;
  division: string;
  avatarSrc: string;
  isDarkMode: boolean;
  onDarkModeChange: (value: boolean) => void;
  onAction: (key: AccountAction) => void;
}

export default function AccountContent({
  name, email, division, avatarSrc, isDarkMode, onDarkModeChange, onAction,
}: AccountContentProps) {
  return (
    <div className={`account-body ${styles.body}`}>
      <AccountIdentity variant="mobile" name={name} email={email} division={division} avatarSrc={avatarSrc} />
      <AccountActions variant="mobile" isDarkMode={isDarkMode} onDarkModeChange={onDarkModeChange} onAction={onAction} />
    </div>
  );
}

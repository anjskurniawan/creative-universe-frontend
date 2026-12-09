import type { ReactNode } from "react";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./AccountIdentity.module.css";

interface AccountIdentityBaseProps {
  name: string;
  email: string;
  avatarSrc: string;
}

type AccountIdentityProps = AccountIdentityBaseProps & (
  | { variant?: "desktop"; children?: ReactNode; division?: never }
  | { variant: "mobile"; division: string; children?: never }
);

export default function AccountIdentity(props: AccountIdentityProps) {
  const { name, email, avatarSrc } = props;

  if (props.variant === "mobile") {
    const { division } = props;
    return (
      <header className={`account-drawer-header ${styles["account-drawer-header"]}`}>
        <div className={`account-drawer-identity ${styles["account-drawer-identity"]}`}>
          <div className={`account-drawer-avatar ${styles["account-drawer-avatar"]}`}>
            <Avatar src={avatarSrc} size={75} alt="" />
          </div>

          <div className={`account-drawer-identity-text ${styles["account-drawer-identity-text"]}`}>
            <h2 className={`account-drawer-name ${styles["account-drawer-name"]} ${style({ color: "neutral" })}`}>{name}</h2>
            <p className={`account-drawer-email ${styles["account-drawer-email"]} ${style({ color: "neutral-subdued" })}`}>{email}</p>
            <p className={`account-drawer-division ${styles["account-drawer-division"]} ${style({ color: "neutral-subdued" })}`}>{division}</p>
          </div>
        </div>
      </header>
    );
  }

  const { children } = props;
  return (
    <div
      className={style({
        display: "flex",
        gap: 12,
        alignItems: "center",
        marginX: 12,
      })}
    >
      <Avatar src={avatarSrc} size={56} />
  
      <div>
        <div className={style({ font: "title" })}>{name}</div>
  
        <div className={style({ font: "ui" })}>{email}</div>
  
        {children}
      </div>
    </div>
  );
}

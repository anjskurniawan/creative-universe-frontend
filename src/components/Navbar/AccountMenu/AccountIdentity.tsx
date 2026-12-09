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
      <header className={`account-header ${styles.header}`}>
        <div className={`account-identity ${styles.identity}`}>
          <div className={`account-avatar ${styles.avatar}`}>
            <Avatar src={avatarSrc} size={75} alt="" />
          </div>

          <div className={`account-details ${styles.details}`}>
            <h2 className={`account-name ${styles.name} ${style({ color: "neutral" })}`}>{name}</h2>
            <p className={`account-email ${styles.email} ${style({ color: "neutral-subdued" })}`}>{email}</p>
            <p className={`account-division ${styles.division} ${style({ color: "neutral-subdued" })}`}>{division}</p>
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

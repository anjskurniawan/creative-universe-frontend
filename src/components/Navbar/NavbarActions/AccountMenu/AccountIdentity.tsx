import type { ReactNode } from "react";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface AccountIdentityProps {
  name: string;
  email: string;
  avatarSrc: string;
  children?: ReactNode;
}

export default function AccountIdentity({
  name,
  email,
  avatarSrc,
  children,
}: AccountIdentityProps) {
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
        <div className={`cu-type-title ${style({ font: "title" })}`}>{name}</div>
  
        <div className={`cu-type-ui-label ${style({ font: "ui" })}`}>{email}</div>
  
        {children}
      </div>
    </div>
  );
}

import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./InformationList.module.css";

const listStyle = style({ backgroundColor: "base", font: "body-sm", color: "neutral" });

export interface InformationListItem {
  id: string;
  label: string;
  value: ReactNode;
  action?: ReactNode;
}

export function InformationListRow({ label, value, action }: Omit<InformationListItem, "id">) {
  return <li className={css.item}>
    <div role="group" aria-label={label} className={css.row}>
      <span className={css.label}>{label}</span>
      <div className={css.value}>{value}</div>
      <div className={css.action}>{action}</div>
    </div>
  </li>;
}

export function InformationList({ items, children, label }: { items?: InformationListItem[]; children?: ReactNode; label: string }) {
  return (
    <ul aria-label={label} className={`${css.list} ${listStyle}`}>
      {items?.map(item => <InformationListRow key={item.id} {...item} />)}
      {children}
    </ul>
  );
}

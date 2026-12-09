import type { ReactNode } from "react";
import { Link } from "react-aria-components";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./AppLauncherFooter.module.css";

interface AppLauncherFooterItemProps {
  label: string;
  icon: ReactNode;
  href: string;
}

const footerLinkStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  ...focusRing(),
  color: "neutral",
  "--cu-app-launcher-footer-hover-bg": { type: "backgroundColor", value: "gray-300" },
  "--cu-app-launcher-footer-pressed-bg": { type: "backgroundColor", value: "gray-400" },
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  disableTapHighlight: true,
});

export default function AppLauncherFooterItem({ label, icon, href }: AppLauncherFooterItemProps) {
  return (
    <Link className={state => `cu-app-launcher-footer-item ${styles["cu-app-launcher-footer-item"]} ${footerLinkStyle(state)}`}
      href={href} target="_blank" rel="noopener noreferrer">
      {icon}
      <span className="cu-app-launcher-footer-label">{label}</span>
    </Link>
  );
}

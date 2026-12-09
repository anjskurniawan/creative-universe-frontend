import { Link } from "react-aria-components";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./AppLauncherTile.module.css";

interface AppLauncherTileProps {
  label: string;
  iconSrc: string;
  href: string;
}

const gridItemStyle = style({
  "--cu-app-launcher-hover-bg": { type: "backgroundColor", value: "gray-100" },
  "--cu-app-launcher-pressed-bg": { type: "backgroundColor", value: "gray-200" },
});

const gridLinkStyle = style({
  ...focusRing(),
  color: "neutral",
  disableTapHighlight: true,
});

export default function AppLauncherTile({ label, iconSrc, href }: AppLauncherTileProps) {
  return (
    <li className={`cu-app-launcher-grid-item ${styles["cu-app-launcher-grid-item"]} ${gridItemStyle}`}>
      <Link className={state => `cu-app-launcher-tile ${styles["cu-app-launcher-tile"]} ${gridLinkStyle(state)}`}
        aria-label={label} href={href} target="_blank" rel="noopener noreferrer">
        {/* Original reference artwork from the supplied Adobe markup. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={`cu-app-launcher-tile-icon ${styles["cu-app-launcher-tile-icon"]}`} src={iconSrc} alt="" width={48} height={48} />
        <span className={`cu-app-launcher-tile-label ${styles["cu-app-launcher-tile-label"]}`}>{label}</span>
      </Link>
    </li>
  );
}

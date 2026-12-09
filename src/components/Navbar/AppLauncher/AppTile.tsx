import { Link } from "react-aria-components";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./AppTile.module.css";

interface AppTileProps {
  label: string;
  iconSrc: string;
  href: string;
}

const gridItemStyle = style({
  "--app-hover-bg": { type: "backgroundColor", value: "gray-100" },
  "--app-pressed-bg": { type: "backgroundColor", value: "gray-200" },
});

const gridLinkStyle = style({
  ...focusRing(),
  color: "neutral",
  disableTapHighlight: true,
});

export default function AppTile({ label, iconSrc, href }: AppTileProps) {
  return (
    <li className={`app-item ${styles.item} ${gridItemStyle}`}>
      <Link className={state => `app-tile ${styles.tile} ${gridLinkStyle(state)}`}
        aria-label={label} href={href} target="_blank" rel="noopener noreferrer">
        {/* Original reference artwork from the supplied Adobe markup. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={`app-icon ${styles.icon}`} src={iconSrc} alt="" width={48} height={48} />
        <span className={`app-label ${styles.label}`}>{label}</span>
      </Link>
    </li>
  );
}

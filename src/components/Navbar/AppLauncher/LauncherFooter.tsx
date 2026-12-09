import Home from "@react-spectrum/s2/icons/Home";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";
import { Link } from "react-aria-components";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./LauncherFooter.module.css";

const footerLinkStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  ...focusRing(),
  color: "neutral",
  "--footer-hover-bg": { type: "backgroundColor", value: "gray-300" },
  "--footer-pressed-bg": { type: "backgroundColor", value: "gray-400" },
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  disableTapHighlight: true,
});

export default function LauncherFooter() {
  return (
    <footer className={`launcher-footer ${styles.footer}`}>
      <h2 className={`footer-title ${styles.title}`}>My Adobe</h2>
      <div className={`footer-items ${styles.items}`}>
        <Link className={state => `footer-item ${styles.item} ${footerLinkStyle(state)}`} href="https://www.adobe.com/home" target="_blank" rel="noopener noreferrer">
          <Home aria-hidden="true" />
          <span className="footer-label">Home</span>
        </Link>
        <Link className={state => `footer-item ${styles.item} ${footerLinkStyle(state)}`} href="https://www.adobe.com/apps" target="_blank" rel="noopener noreferrer">
          <AppsAll aria-hidden="true" />
          <span className="footer-label">All apps</span>
        </Link>
      </div>
    </footer>
  );
}

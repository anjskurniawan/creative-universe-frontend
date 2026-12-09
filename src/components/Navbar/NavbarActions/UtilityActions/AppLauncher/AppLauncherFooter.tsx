import Home from "@react-spectrum/s2/icons/Home";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";
import { Link } from "react-aria-components";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./AppLauncherFooter.module.css";

const footerLinkStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  ...focusRing(),
  color: "neutral",
  "--cu-app-launcher-footer-hover-bg": { type: "backgroundColor", value: "gray-300" },
  "--cu-app-launcher-footer-pressed-bg": { type: "backgroundColor", value: "gray-400" },
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  disableTapHighlight: true,
});

export default function AppLauncherFooter() {
  return (
    <footer className={`cu-app-launcher-footer ${styles["cu-app-launcher-footer"]}`}>
      <h2 className={`cu-app-launcher-footer-title ${styles["cu-app-launcher-footer-title"]}`}>My Adobe</h2>
      <div className={`cu-app-launcher-footer-items ${styles["cu-app-launcher-footer-items"]}`}>
        <Link className={state => `cu-app-launcher-footer-item ${styles["cu-app-launcher-footer-item"]} ${footerLinkStyle(state)}`} href="https://www.adobe.com/home" target="_blank" rel="noopener noreferrer">
          <Home aria-hidden="true" />
          <span className="cu-app-launcher-footer-label">Home</span>
        </Link>
        <Link className={state => `cu-app-launcher-footer-item ${styles["cu-app-launcher-footer-item"]} ${footerLinkStyle(state)}`} href="https://www.adobe.com/apps" target="_blank" rel="noopener noreferrer">
          <AppsAll aria-hidden="true" />
          <span className="cu-app-launcher-footer-label">All apps</span>
        </Link>
      </div>
    </footer>
  );
}

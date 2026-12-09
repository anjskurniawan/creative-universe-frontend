import { Link } from "react-aria-components";
import Home from "@react-spectrum/s2/icons/Home";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./AppLauncher.module.css";
// Temporary Adobe reference fixtures for visual QA only.
const referenceApps = [
  ["Adobe Firefly", "firefly_appicon_noshadow_v2_128.png", "https://firefly.adobe.com/"],
  ["Acrobat", "acrobat_reader_appicon_noshadow_128.png", "https://acrobat.adobe.com/"],
  ["Adobe Express", "adobeexpress_appicon_noshadow_128.png", "https://new.express.adobe.com/"],
  ["Photoshop", "ps_appicon_noshadow_128.png", "https://photoshop.adobe.com/"],
  ["Lightroom", "lr_appicon_noshadow_128.png", "https://lightroom.adobe.com/"],
  ["Stock", "st_appicon_noshadow_128.png", "https://stock.adobe.com/"],
  ["Acrobat Sign", "adobe_sign_appicon_noshadow_128.png", "https://adobe.na1.adobesign.com/account/homeJS"],
  ["Fonts", "adobe_fonts_appicons_noshadow_128.png", "https://fonts.adobe.com/"],
  ["Behance", "be_appicon_128.png", "https://www.behance.net/"],
  ["Frame.io", "frameio_appicon_128.png", "https://accounts.frame.io/adobe-login"],
  ["Experience Cloud", "ec_appicon_noshadow_128.png", "https://experience.adobe.com/"],
] as const;

const artworkBase = "https://prod.adobeccstatic.com/unav/assets/";

const footerLinkStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  ...focusRing(),
  color: "neutral",
  "--cu-app-launcher-footer-hover-bg": { type: "backgroundColor", value: "gray-300" },
  "--cu-app-launcher-footer-pressed-bg": { type: "backgroundColor", value: "gray-400" },
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  disableTapHighlight: true,
});

const gridItemStyle = style({
  "--cu-app-launcher-hover-bg": { type: "backgroundColor", value: "gray-100" },
  "--cu-app-launcher-pressed-bg": { type: "backgroundColor", value: "gray-200" },
});

const gridLinkStyle = style({
  ...focusRing(),
  color: "neutral",
  disableTapHighlight: true,
});

export default function AppLauncherDrawer() {

  return (
    <>
      <header className={`cu-app-launcher-header ${styles["cu-app-launcher-header"]} ${styles["cu-app-launcher-header"]}`}>
        <h2 id="cu-app-launcher-title" className={`cu-app-launcher-title ${styles["cu-app-launcher-title"]} ${styles["cu-app-launcher-title"]}`}>Web Apps</h2>
      </header>
      <ul className={`cu-app-launcher-grid ${styles["cu-app-launcher-grid"]} ${styles["cu-app-launcher-grid"]}`} aria-labelledby="cu-app-launcher-title">
        {referenceApps.map(([name, artwork, href]) => (
          <li key={name} className={`cu-app-launcher-grid-item ${styles["cu-app-launcher-grid-item"]} ${gridItemStyle}`}>
            <Link className={state => `cu-app-launcher-tile ${styles["cu-app-launcher-tile"]} ${gridLinkStyle(state)}`}
              aria-label={name} href={href} target="_blank" rel="noopener noreferrer">
              {/* Original reference artwork from the supplied Adobe markup. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={`cu-app-launcher-tile-icon ${styles["cu-app-launcher-tile-icon"]} ${styles["cu-app-launcher-tile-icon"]}`} src={`${artworkBase}${artwork}`} alt="" width={48} height={48} />
              <span className={`cu-app-launcher-tile-label ${styles["cu-app-launcher-tile-label"]} ${styles["cu-app-launcher-tile-label"]}`}>{name}</span>
            </Link>
          </li>
        ))}
        <li role="presentation" aria-hidden="true" className={`cu-app-launcher-hidden-tile ${styles["cu-app-launcher-hidden-tile"]} ${styles["cu-app-launcher-hidden-tile"]}`} />
      </ul>
      <div className={`cu-app-launcher-footer ${styles["cu-app-launcher-footer"]} ${styles["cu-app-launcher-footer"]}`}>
        <h2 className={`cu-app-launcher-footer-title ${styles["cu-app-launcher-footer-title"]} ${styles["cu-app-launcher-footer-title"]}`}>My Adobe</h2>
        <div className={`cu-app-launcher-footer-items ${styles["cu-app-launcher-footer-items"]} ${styles["cu-app-launcher-footer-items"]}`}>
          <Link className={state => `cu-app-launcher-footer-item ${styles["cu-app-launcher-footer-item"]} ${footerLinkStyle(state)}`} href="https://www.adobe.com/home" target="_blank" rel="noopener noreferrer">
            <Home aria-hidden="true" />
            <span className="cu-app-launcher-footer-label">Home</span>
          </Link>
          <Link className={state => `cu-app-launcher-footer-item ${styles["cu-app-launcher-footer-item"]} ${footerLinkStyle(state)}`} href="https://www.adobe.com/apps" target="_blank" rel="noopener noreferrer">
            <AppsAll aria-hidden="true" />
            <span className="cu-app-launcher-footer-label">All apps</span>
          </Link>
        </div>
      </div>
    </>
  );
}

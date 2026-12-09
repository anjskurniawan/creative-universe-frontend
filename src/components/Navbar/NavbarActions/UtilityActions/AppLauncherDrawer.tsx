import { Link } from "react-aria-components";
import Home from "@react-spectrum/s2/icons/Home";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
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

const tileStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  ...focusRing(),
  color: "neutral",
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  disableTapHighlight: true,
});

export default function AppLauncherDrawer() {

  return (
    <>
      <header className="app-launcher-header">
        <h2 id="app-launcher-title">Web Apps</h2>
      </header>
      <ul className="app-launcher-grid" aria-labelledby="app-launcher-title">
        {referenceApps.map(([name, artwork, href]) => (
          <li key={name}>
            <Link className={state => `app-launcher-tile ${tileStyle(state)}`}
              aria-label={name} href={href} target="_blank" rel="noopener noreferrer">
              {/* Original reference artwork from the supplied Adobe markup. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="app-launcher-artwork" src={`${artworkBase}${artwork}`} alt="" width={48} height={48} />
              <span className="app-launcher-label">{name}</span>
            </Link>
          </li>
        ))}
        <li role="presentation" aria-hidden="true" className="app-launcher-hidden-tile" />
      </ul>
      <footer className="app-launcher-footer">
        <h2>My Adobe</h2>
        <div className="app-launcher-footer-items">
          <Link className={state => `app-launcher-footer-item ${tileStyle(state)}`} href="https://www.adobe.com/home" target="_blank" rel="noopener noreferrer">
            <Home aria-hidden="true" />
            <span>Home</span>
          </Link>
          <Link className={state => `app-launcher-footer-item ${tileStyle(state)}`} href="https://www.adobe.com/apps" target="_blank" rel="noopener noreferrer">
            <AppsAll aria-hidden="true" />
            <span>All apps</span>
          </Link>
        </div>
      </footer>
    </>
  );
}

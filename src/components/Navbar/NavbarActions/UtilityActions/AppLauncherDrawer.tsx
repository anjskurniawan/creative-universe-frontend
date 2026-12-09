import { Button } from "react-aria-components";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import Home from "@react-spectrum/s2/icons/Home";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
// Temporary Adobe reference fixtures for visual QA only.
const referenceApps = [
  ["Adobe Firefly", "firefly_appicon_noshadow_v2_128.png"],
  ["Acrobat", "acrobat_reader_appicon_noshadow_128.png"],
  ["Adobe Express", "adobeexpress_appicon_noshadow_128.png"],
  ["Photoshop", "ps_appicon_noshadow_128.png"],
  ["Lightroom", "lr_appicon_noshadow_128.png"],
  ["Stock", "st_appicon_noshadow_128.png"],
  ["Acrobat Sign", "adobe_sign_appicon_noshadow_128.png"],
  ["Fonts", "adobe_fonts_appicons_noshadow_128.png"],
  ["Behance", "be_appicon_128.png"],
  ["Frame.io", "frameio_appicon_128.png"],
  ["Experience Cloud", "ec_appicon_noshadow_128.png"],
] as const;

const artworkBase = "https://prod.adobeccstatic.com/unav/assets/";

const tileStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  ...focusRing(),
  color: "neutral",
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  disableTapHighlight: true,
});

export default function AppLauncherDrawer({ onClose }: { onClose: () => void }) {
  function unavailable(name: string) {
    onClose();
    ToastQueue.info(`${name} is a visual reference only.`, { timeout: 5000 });
  }

  return (
    <>
      <header className="app-launcher-header">
        <h2 id="app-launcher-title">Web Apps</h2>
      </header>
      <ul className="app-launcher-grid" aria-labelledby="app-launcher-title">
        {referenceApps.map(([name, artwork]) => (
          <li key={name}>
            <Button className={state => `app-launcher-tile ${tileStyle(state)}`}
              aria-label={name} onPress={() => unavailable(name)}>
              {/* Original reference artwork from the supplied Adobe markup. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="app-launcher-artwork" src={`${artworkBase}${artwork}`} alt="" width={48} height={48} />
              <span className="app-launcher-label">{name}</span>
            </Button>
          </li>
        ))}
        <li role="presentation" aria-hidden="true" className="app-launcher-hidden-tile" />
      </ul>
      <footer className="app-launcher-footer">
        <h2>My Adobe</h2>
        <div className="app-launcher-footer-items">
          <Button className={state => `app-launcher-footer-item ${tileStyle(state)}`} onPress={() => unavailable("Home")}>
            <Home aria-hidden="true" />
            <span>Home</span>
          </Button>
          <Button className={state => `app-launcher-footer-item ${tileStyle(state)}`} onPress={() => unavailable("All apps")}>
            <AppsAll aria-hidden="true" />
            <span>All apps</span>
          </Button>
        </div>
      </footer>
    </>
  );
}

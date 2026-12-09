import { Button } from "react-aria-components";
import { useRouter } from "next/navigation";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import Home from "@react-spectrum/s2/icons/Home";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";
import { focusRing, style } from "@react-spectrum/s2/style" with { type: "macro" };
import { applicationDefinitions } from "@/data/prototypeApps";

const tileStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  ...focusRing(),
  color: "neutral",
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
  disableTapHighlight: true,
});

export default function AppLauncherDrawer({ onClose }: { onClose: () => void }) {
  const router = useRouter();

  function navigate(href: string) {
    onClose();
    router.push(href);
  }

  function unavailable(name: string) {
    onClose();
    ToastQueue.info(`${name} is not available in this prototype.`, { timeout: 5000 });
  }

  return (
    <>
      <header className="app-launcher-header">
        <h2 id="app-launcher-title">Web Apps</h2>
      </header>
      <ul className="app-launcher-grid" aria-labelledby="app-launcher-title">
        {applicationDefinitions.map(([id, name]) => (
          <li key={id}>
            <Button className={state => `app-launcher-tile ${tileStyle(state)}`}
              aria-label={name} onPress={() => unavailable(name)}>
              {/* Existing CU artwork; dedicated app icons are not yet available. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="app-launcher-artwork" src={`/images/sub-apps/${id}-poster.png`} alt="" width={48} height={48} />
              <span className="app-launcher-label">{name}</span>
            </Button>
          </li>
        ))}
        <li>
          <Button className={state => `app-launcher-tile ${tileStyle(state)}`}
            onPress={() => navigate("/crea-ai")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="app-launcher-artwork" src="/brand/logo.svg" alt="" width={48} height={48} />
            <span className="app-launcher-label">Crea AI</span>
          </Button>
        </li>
      </ul>
      <footer className="app-launcher-footer">
        <h2>My Creative Universe</h2>
        <div className="app-launcher-footer-items">
          <Button className={state => `app-launcher-footer-item ${tileStyle(state)}`} onPress={() => navigate("/")}>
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

import { useMobileViewport } from "@/hooks/useMobileViewport";
import AppTile from "./AppTile";
import { apps } from "./appLauncher.data";
import styles from "./AppLauncher.module.css";

export default function AppGrid() {
  const isMobile = useMobileViewport();
  const visibleApps = isMobile ? apps : apps.slice(0, 7);

  return (
    <div className={`app-body ${styles.body}`}>
      <ul role="list" className={`app-grid ${styles.grid}`} aria-label="Web Apps">
        {visibleApps.map(app => <AppTile key={app.label} {...app} />)}
        <li role="presentation" aria-hidden="true" className={`app-spacer ${styles.spacer}`} />
      </ul>
    </div>
  );
}

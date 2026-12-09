import AppLauncherTile from "./AppLauncherTile";
import { apps } from "./appLauncher.data";
import styles from "./AppLauncher.module.css";

export default function AppLauncherDrawer() {
  return (
    <div className={`cu-app-launcher-body ${styles["cu-app-launcher-body"]}`}>
      <ul role="list" className={`cu-app-launcher-grid ${styles["cu-app-launcher-grid"]}`} aria-label="Web Apps">
        {apps.map(app => <AppLauncherTile key={app.label} {...app} />)}
        <li role="presentation" aria-hidden="true" className={`cu-app-launcher-hidden-tile ${styles["cu-app-launcher-hidden-tile"]}`} />
      </ul>
    </div>
  );
}

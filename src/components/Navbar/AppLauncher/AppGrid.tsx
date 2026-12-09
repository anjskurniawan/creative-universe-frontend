import AppTile from "./AppTile";
import { apps } from "./appLauncher.data";
import styles from "./AppLauncher.module.css";

export default function AppGrid() {
  return (
    <div className={`app-body ${styles.body}`}>
      <ul role="list" className={`app-grid ${styles.grid}`} aria-label="Web Apps">
        {apps.map(app => <AppTile key={app.label} {...app} />)}
        <li role="presentation" aria-hidden="true" className={`app-spacer ${styles.spacer}`} />
      </ul>
    </div>
  );
}

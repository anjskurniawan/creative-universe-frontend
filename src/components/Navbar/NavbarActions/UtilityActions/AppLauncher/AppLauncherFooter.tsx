import Home from "@react-spectrum/s2/icons/Home";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";
import AppLauncherFooterItem from "./AppLauncherFooterItem";
import styles from "./AppLauncherFooter.module.css";

export default function AppLauncherFooter() {
  return (
    <footer className={`cu-app-launcher-footer ${styles["cu-app-launcher-footer"]}`}>
      <h2 className={`cu-app-launcher-footer-title ${styles["cu-app-launcher-footer-title"]}`}>My Adobe</h2>
      <div className={`cu-app-launcher-footer-items ${styles["cu-app-launcher-footer-items"]}`}>
        <AppLauncherFooterItem icon={<Home aria-hidden="true" />} label="Home" href="https://www.adobe.com/home" />
        <AppLauncherFooterItem icon={<AppsAll aria-hidden="true" />} label="All apps" href="https://www.adobe.com/apps" />
      </div>
    </footer>
  );
}

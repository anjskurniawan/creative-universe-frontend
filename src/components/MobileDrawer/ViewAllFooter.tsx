import { LinkButton } from "@react-spectrum/s2/LinkButton";
import styles from "./ViewAllFooter.module.css";

interface ViewAllFooterProps {
  href: string;
  label: string;
  onNavigate?: () => void;
}

export default function ViewAllFooter({ href, label, onNavigate }: ViewAllFooterProps) {
  return (
    <footer className="mobile-drawer-view-all-footer">
      <div className={styles.actions}>
        <LinkButton href={href} variant="secondary" size="M"
          UNSAFE_className={styles.link} onPress={onNavigate}>
          <span className={styles.label}>{label}</span>
        </LinkButton>
      </div>
    </footer>
  );
}

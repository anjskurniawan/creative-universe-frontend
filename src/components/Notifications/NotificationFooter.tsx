import { Divider } from "@react-spectrum/s2/Divider";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function NotificationFooter({onNavigate, isCompact = false}: {onNavigate?: () => void; isCompact?: boolean} = {}) {
  if (isCompact) {
    return (
      <footer className="notification-footer">
        <div className="notification-footer-actions">
          <LinkButton href="/notifications" variant="secondary" size="M"
            UNSAFE_className="notification-view-all " onPress={onNavigate}>
            <span className="notification-view-all-label">View all notifications</span>
          </LinkButton>
        </div>
      </footer>
    );
  }

  return (
    <footer>
      <Divider size="S" styles={style({ marginX: 16 })} />
      <div className={style({display: "flex", justifyContent: "center", padding: {default: 12, md: 16}})}>
        <LinkButton href="/notifications" variant="secondary" size="M" onPress={onNavigate}>
          View all notifications
        </LinkButton>
      </div>
    </footer>
  );
}

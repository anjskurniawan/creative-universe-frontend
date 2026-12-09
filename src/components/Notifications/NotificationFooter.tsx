import { Divider } from "@react-spectrum/s2/Divider";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function NotificationFooter({onNavigate, isCompact = false}: {onNavigate?: () => void; isCompact?: boolean} = {}) {
  return (
    <footer>
      {!isCompact && <Divider size="S" styles={style({ marginX: 16 })} />}
      <div className={isCompact
        ? style({display: "flex", justifyContent: "end", padding: 12})
        : style({display: "flex", justifyContent: "center", padding: {default: 12, md: 16}})}>
        <LinkButton href="/notifications" variant="secondary" size="M" onPress={onNavigate}>
          View all notifications
        </LinkButton>
      </div>
    </footer>
  );
}

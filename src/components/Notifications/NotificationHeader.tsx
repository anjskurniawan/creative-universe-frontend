import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import "./NotificationHeader.css";

export default function NotificationHeader({isPreview = false}: {isPreview?: boolean}) {
  return (
    <header data-notification-preview={isPreview} className={isPreview
      ? style({font: {default: "title-lg", md: "title-sm"}})
      : style({font: "title"})}>
      <div className="notifications-container-header">
        <h2 className="notification-string">Notifications</h2>
      </div>
      {isPreview
        ? <div className="heading-content-separator" role="separator" />
        : <Divider size="S" styles={style({marginX: 16})} />}
    </header>
  );
}

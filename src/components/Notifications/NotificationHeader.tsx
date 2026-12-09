import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function NotificationHeader({isPreview = false}: {isPreview?: boolean}) {
  return (
    <header>
      <div className={isPreview
        ? style({display: "flex", alignItems: "center", gap: 8, paddingStart: {default: 20, md: 16}, paddingEnd: 16, paddingTop: 16, paddingBottom: 12, font: {default: "title-lg", md: "title-sm"}})
        : style({display: "flex", alignItems: "center", gap: 8, padding: 16, font: "title"})}>
        <h2 className="notification-string" style={{font: "inherit", fontFamily: "adobe-clean-spectrum-vf, system-ui, sans-serif", margin: 0}}>
          Notifications
        </h2>
      </div>
      <Divider size="S" styles={isPreview
        ? style({marginStart: {default: 20, md: 16}, marginEnd: 16})
        : style({marginX: 16})} />
    </header>
  );
}

import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function NotificationHeader({isPreview = false}: {isPreview?: boolean}) {
  return (
    <header>
      <div className={isPreview
        ? style({display: "flex", alignItems: "center", gap: 8, paddingStart: {default: 20, md: 16}, paddingEnd: 16, paddingTop: 16, paddingBottom: 12})
        : style({display: "flex", alignItems: "center", gap: 8, padding: 16})}>
        <h2 className={`notification-string ${isPreview
          ? style({font: {default: "title-lg", md: "title-sm"}, margin: 0})
          : style({font: "title", margin: 0})}`}>
          Notifications
        </h2>
      </div>
      <Divider size="S" styles={isPreview
        ? style({marginStart: {default: 20, md: 16}, marginEnd: 16})
        : style({marginX: 16})} />
    </header>
  );
}

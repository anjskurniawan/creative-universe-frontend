import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function NotificationHeader({isPreview = false}: {isPreview?: boolean}) {
  return (
    <header>
      <div className={isPreview
        ? style({display: "flex", alignItems: "center", gap: 8, paddingX: 16, paddingTop: 16, paddingBottom: 12})
        : style({display: "flex", alignItems: "center", gap: 8, padding: 16})}>
        <h2 className={isPreview
          ? style({font: "title-sm", margin: 0})
          : style({font: "title", margin: 0})}>
          Notifications
        </h2>
      </div>
      <Divider size="S" styles={style({marginX: 16})} />
    </header>
  );
}

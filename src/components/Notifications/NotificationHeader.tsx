import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function NotificationHeader({isPreview = false}: {isPreview?: boolean}) {
  return (
    <header>
      <h2 className={isPreview
        ? style({font: "title-sm", margin: 0, padding: 16})
        : style({font: "title", margin: 0, padding: 16})}>
        Notifications
      </h2>
      <Divider size="S" styles={style({marginX: 16})} />
    </header>
  );
}

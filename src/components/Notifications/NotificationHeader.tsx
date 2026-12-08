import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function NotificationHeader() {
  return (
    <header>
      <h2 className={`cu-type-title ${style({font: "title", margin: 0, padding: 16})}`}>
        Notifications
      </h2>
      <Divider size="S" styles={style({marginX: 16})} />
    </header>
  );
}

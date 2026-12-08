import { IllustratedMessage, Content } from "@react-spectrum/s2/IllustratedMessage";
import EmptyImage from "@react-spectrum/s2/illustrations/gradient/generic1/Image";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function NotificationEmptyState() {
  return (
    <div className={style({minHeight: 240, padding: 16, display: "flex", alignItems: "center", justifyContent: "center"})}>
      <IllustratedMessage>
        <EmptyImage />
        <Content>Activity and notifications will appear here.</Content>
      </IllustratedMessage>
    </div>
  );
}

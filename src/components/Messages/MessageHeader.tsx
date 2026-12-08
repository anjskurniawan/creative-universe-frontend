import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Divider } from "@react-spectrum/s2/Divider";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface MessageHeaderProps {
  title: string;
  onBack?: () => void;
}

export default function MessageHeader({ title, onBack }: MessageHeaderProps) {
  return (
    <header>
      <div className={style({ display: "flex", alignItems: "center", gap: 8, padding: 16 })}>
        {onBack && (
          <ActionButton size="M" isQuiet aria-label="Back to messages" onPress={onBack}>
            <ChevronLeft />
          </ActionButton>
        )}
        <h2 className={`cu-type-title ${style({ font: "title", margin: 0 })}`}>{title}</h2>
      </div>
      <Divider size="S" styles={style({ marginX: 16 })} />
    </header>
  );
}

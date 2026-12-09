import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Divider } from "@react-spectrum/s2/Divider";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface MessageHeaderProps {
  title: string;
  onBack?: () => void;
  isMobilePreview?: boolean;
}

export default function MessageHeader({ title, onBack, isMobilePreview = false }: MessageHeaderProps) {
  if (isMobilePreview) {
    return (
      <header className={`messages-header ${style({font: "title-lg"})}`}>
        <div className="messages-container-header">
          <h2 className="messages-string">{title}</h2>
        </div>
        <div className="heading-content-separator" role="separator" />
      </header>
    );
  }
  return (
    <header>
      <div className={style({ display: "flex", alignItems: "center", gap: 8, padding: 16 })}>
        {onBack && (
          <ActionButton size="M" isQuiet aria-label="Back to messages" onPress={onBack}>
            <ChevronLeft />
          </ActionButton>
        )}
        <h2 className={style({ font: "title", margin: 0 })}>{title}</h2>
      </div>
      <Divider size="S" styles={style({ marginX: 16 })} />
    </header>
  );
}

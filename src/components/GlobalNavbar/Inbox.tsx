import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import Email from "@react-spectrum/s2/icons/Email";

interface InboxProps {
  onPress?: () => void;
}

export default function Inbox({ onPress }: InboxProps) {
  return (
    <TooltipTrigger placement="bottom">
      <ActionButton size="L" isQuiet aria-label="Inbox" onPress={onPress}>
        <Email />
      </ActionButton>

      <Tooltip>Inbox</Tooltip>
    </TooltipTrigger>
  );
}

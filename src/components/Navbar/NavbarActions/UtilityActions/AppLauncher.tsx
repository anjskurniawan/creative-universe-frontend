import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";

interface AppLauncherProps {
  onPress?: () => void;
}

export default function AppLauncher({ onPress }: AppLauncherProps) {
  return (
    <TooltipTrigger placement="bottom">
      <ActionButton
        size="M"
        isQuiet
        aria-label="Apps launcher"
        onPress={onPress}
      >
        <AppsAll />
      </ActionButton>

      <Tooltip>Apps</Tooltip>
    </TooltipTrigger>
  );
}

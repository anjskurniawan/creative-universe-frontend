"use client";

import dynamic from "next/dynamic";

import { useMobileViewport } from "@/hooks/useMobileViewport";
import MobileDrawer from "@/components/MobileDrawer";
import { DialogTrigger } from "@react-spectrum/s2/Popover";
import styles from "./AppLauncher.module.css";
import LauncherFooter from "./LauncherFooter";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";

const AppGrid = dynamic(() => import("./AppGrid"), {
  ssr: false,
  loading: () => <div role="status" className="p-4">Loading apps…</div>,
});

interface AppLauncherProps {
  onPress?: () => void;
}

export default function AppLauncher({ onPress }: AppLauncherProps) {
  const isMobile = useMobileViewport();

  if (isMobile) {
    return (
      <DialogTrigger onOpenChange={open => { if (open) onPress?.(); }}>
        <TooltipTrigger placement="bottom">
          <ActionButton size="M" isQuiet aria-label="Apps launcher">
            <AppsAll />
          </ActionButton>
          <Tooltip>Apps</Tooltip>
        </TooltipTrigger>
        <MobileDrawer
          label="Apps launcher"
          title="Web Apps"
          headerBehavior="scroll"
          footer={<LauncherFooter />}
          footerBehavior="scroll"
          overlayClassName="app-overlay"
          modalClassName={`app-drawer ${styles.drawer}`}
          dialogClassName={`app-content ${styles.content}`}
          variant="content"
        >
          <AppGrid />
        </MobileDrawer>
      </DialogTrigger>
    );
  }

  return (
    <TooltipTrigger placement="bottom">
      <ActionButton
        size="M"
        isQuiet
        aria-label="Apps launcher"
        onPress={() => {
          onPress?.();
          ToastQueue.info("Apps launcher is not available in this prototype.", { timeout: 5000 });
        }}
      >
        <AppsAll />
      </ActionButton>

      <Tooltip>Apps</Tooltip>
    </TooltipTrigger>
  );
}

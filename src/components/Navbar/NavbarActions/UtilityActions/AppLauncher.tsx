"use client";

import { useSyncExternalStore } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { DialogTrigger } from "@react-spectrum/s2/Popover";
import { setColorScheme, style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";
import AppLauncherDrawer from "./AppLauncherDrawer";
import "./AppLauncher.css";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";

const mobileQuery = "(width < 768px)";

function subscribeMobile(listener: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getMobileSnapshot() {
  return window.matchMedia(mobileQuery).matches;
}

function getServerSnapshot() {
  return false;
}

const drawerSurface = style({
  ...setColorScheme(),
  "--s2-container-bg": {
    type: "backgroundColor",
    value: { default: "layer-2", forcedColors: "Background" },
  },
  backgroundColor: "--s2-container-bg",
  color: "neutral",
});

interface AppLauncherProps {
  onPress?: () => void;
}

export default function AppLauncher({ onPress }: AppLauncherProps) {
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
  const { isDarkMode } = useTheme();

  if (isMobile) {
    return (
      <DialogTrigger onOpenChange={open => { if (open) onPress?.(); }}>
        <TooltipTrigger placement="bottom">
          <ActionButton size="M" isQuiet aria-label="Apps launcher">
            <AppsAll />
          </ActionButton>
          <Tooltip>Apps</Tooltip>
        </TooltipTrigger>
        <ModalOverlay isDismissable className="app-launcher-overlay">
          <Modal className={`app-launcher-drawer ${drawerSurface({ colorScheme: isDarkMode ? "dark" : "light" })}`}>
            <Dialog aria-label="Apps launcher" className="app-launcher-content">
              {({ close }) => <AppLauncherDrawer onClose={close} />}
            </Dialog>
          </Modal>
        </ModalOverlay>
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

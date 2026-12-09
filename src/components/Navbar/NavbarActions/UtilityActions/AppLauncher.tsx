"use client";

import dynamic from "next/dynamic";

import { useSyncExternalStore } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { DialogTrigger } from "@react-spectrum/s2/Popover";
import { setColorScheme, style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";
import styles from "./AppLauncher.module.css";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";
import AppsAll from "@react-spectrum/s2/icons/AppsAll";

const AppLauncherDrawer = dynamic(() => import("./AppLauncherDrawer"), {
  ssr: false,
  loading: () => <div role="status" className="p-4">Loading apps…</div>,
});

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
  const colorScheme = isDarkMode ? "dark" : "light";

  if (isMobile) {
    return (
      <DialogTrigger onOpenChange={open => { if (open) onPress?.(); }}>
        <TooltipTrigger placement="bottom">
          <ActionButton size="M" isQuiet aria-label="Apps launcher">
            <AppsAll />
          </ActionButton>
          <Tooltip>Apps</Tooltip>
        </TooltipTrigger>
        <ModalOverlay isDismissable className={`cu-app-launcher-overlay ${styles["cu-app-launcher-overlay"]} ${styles["cu-app-launcher-overlay"]}`}>
          <Modal
            data-color-scheme={colorScheme}
            className={`cu-app-launcher-drawer ${styles["cu-app-launcher-drawer"]} ${drawerSurface({ colorScheme })}`}
          >
            <Dialog aria-label="Apps launcher" className={`cu-app-launcher-content ${styles["cu-app-launcher-content"]} ${styles["cu-app-launcher-content"]}`}>
              <AppLauncherDrawer />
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

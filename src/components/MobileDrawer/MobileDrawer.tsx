"use client";

import type { ComponentProps } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { setColorScheme, style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";
import styles from "./MobileDrawer.module.css";

const drawerSurface = style({
  ...setColorScheme(),
  "--s2-container-bg": {
    type: "backgroundColor",
    value: { default: "layer-2", forcedColors: "Background" },
  },
  backgroundColor: "--s2-container-bg",
  color: "neutral",
});

interface MobileDrawerProps {
  label: string;
  children: ComponentProps<typeof Dialog>["children"];
  variant?: "full" | "content";
  overlayClassName?: string;
  modalClassName?: string;
  dialogClassName?: string;
}

/** Shared mobile shell. The owning feature provides its DialogTrigger and content. */
export default function MobileDrawer({
  label,
  children,
  variant = "full",
  overlayClassName = "",
  modalClassName = "",
  dialogClassName = "",
}: MobileDrawerProps) {
  const { isDarkMode } = useTheme();
  const colorScheme = isDarkMode ? "dark" : "light";

  return (
    <ModalOverlay isDismissable className={`${overlayClassName} ${styles.overlay}`}>
      <Modal
        data-color-scheme={colorScheme}
        className={`${modalClassName} ${styles.drawer} ${variant === "full" ? styles.full : styles.content} ${drawerSurface({ colorScheme })}`}
      >
        <Dialog
          aria-label={label}
          className={`${dialogClassName} ${styles.dialog}`}
        >
          {children}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}

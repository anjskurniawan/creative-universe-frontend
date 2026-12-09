"use client";

import type { ReactNode } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import Close from "@react-spectrum/s2/icons/Close";
import { setColorScheme, style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";
import styles from "./AppSideNav.module.css";

const surface = style({
  ...setColorScheme(),
  "--s2-container-bg": {
    type: "backgroundColor",
    value: { default: "layer-2", forcedColors: "Background" },
  },
  backgroundColor: "--s2-container-bg",
  color: "neutral",
});

interface SideNavOverlayProps {
  label: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}

export default function SideNavOverlay({
  label,
  isOpen,
  onOpenChange,
  children,
}: SideNavOverlayProps) {
  const { isDarkMode } = useTheme();
  const colorScheme = isDarkMode ? "dark" : "light";

  return (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      isDismissable
      className={styles.overlay}
    >
      <Modal
        data-color-scheme={colorScheme}
        className={`${styles.panel} ${surface({ colorScheme })}`}
      >
        <Dialog aria-label={label} className={styles.dialog}>
          {({ close }) => (
            <>
              <header className={styles.header}>
                <ActionButton isQuiet autoFocus aria-label="Close side navigation" onPress={close}>
                  <Close />
                </ActionButton>
              </header>
              <div className={styles.body}>{children}</div>
            </>
          )}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}

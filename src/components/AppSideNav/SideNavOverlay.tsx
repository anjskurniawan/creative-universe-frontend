"use client";

import type { ReactNode } from "react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { setColorScheme, style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";
import type { SideNavSurface } from "./appSideNav.types";
import styles from "./AppSideNav.module.css";

const overlaySurface = style({
  ...setColorScheme(),
  "--s2-container-bg": {
    type: "backgroundColor",
    value: { default: "layer-2", surface: { header: "layer-1" }, forcedColors: "Background" },
  },
  backgroundColor: "--s2-container-bg",
  color: "neutral",
});

interface SideNavOverlayProps {
  label: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  surface?: SideNavSurface;
  inset?: boolean;
  debugGuides?: boolean;
  children: ReactNode;
}

export default function SideNavOverlay({
  label,
  isOpen,
  onOpenChange,
  surface = "independent",
  inset,
  debugGuides,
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
        data-app-side-nav=""
        data-color-scheme={colorScheme}
        className={[styles.panel, inset && styles.inset, debugGuides && styles.debugGuides, overlaySurface({ colorScheme, surface })].filter(Boolean).join(" ")}
      >
        <Dialog aria-label={label} className={styles.dialog}>
          <header className={styles.mobileHeader}>
            <h2 className={style({ font: "heading-sm" })}>Navigation</h2>
          </header>
          {children}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}

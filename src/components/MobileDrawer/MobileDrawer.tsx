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
  title?: string;
  headerBehavior?: "fixed" | "scroll";
  footer?: ComponentProps<typeof Dialog>["children"];
  footerBehavior?: "fixed" | "scroll";
  bodyClassName?: string;
  children: ComponentProps<typeof Dialog>["children"];
  variant?: "full" | "content";
  overlayClassName?: string;
  modalClassName?: string;
  dialogClassName?: string;
}

/** Shared mobile shell. The owning feature provides its DialogTrigger and content. */
export default function MobileDrawer({
  label,
  title,
  headerBehavior = "fixed",
  footer,
  footerBehavior = "fixed",
  bodyClassName = "",
  children,
  variant = "full",
  overlayClassName = "",
  modalClassName = "",
  dialogClassName = "",
}: MobileDrawerProps) {
  const { isDarkMode } = useTheme();
  const colorScheme = isDarkMode ? "dark" : "light";
  const header = title ? (
    <header className={`mobile-drawer-header ${style({font: "title-lg"})}`}>
      <div className={styles.headerRow}>
        <h2 className={`mobile-drawer-title ${styles.title}`}>{title}</h2>
      </div>
    </header>
  ) : null;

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
          {dialogProps => {
            const footerContent = typeof footer === "function" ? footer(dialogProps) : footer;
            return (
              <>
                {headerBehavior === "fixed" && header}
                <div className={`mobile-drawer-body ${styles.body} ${bodyClassName}`}>
                  {headerBehavior === "scroll" && header}
                  {typeof children === "function" ? children(dialogProps) : children}
                  {footerBehavior === "scroll" && footerContent}
                </div>
                {footerBehavior === "fixed" && footerContent}
              </>
            );
          }}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}

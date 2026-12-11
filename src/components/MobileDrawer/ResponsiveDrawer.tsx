"use client";

import type { ReactNode } from "react";
import { Dialog } from "react-aria-components/Dialog";
import { Popover } from "@react-spectrum/s2/Popover";
import { useMobileViewport } from "@/hooks/useMobileViewport";
import MobileDrawer, { DrawerContent, type MobileDrawerProps } from "./MobileDrawer";
import styles from "./MobileDrawer.module.css";

type ResponsiveDrawerProps = Omit<MobileDrawerProps, "children" | "footer"> & {
  children: ReactNode;
  footer?: ReactNode;
  hideDesktopFooter?: boolean;
};

export default function ResponsiveDrawer({ hideDesktopFooter = false, ...props }: ResponsiveDrawerProps) {
  const isMobile = useMobileViewport();

  if (isMobile) return <MobileDrawer {...props} />;

  return (
    <Popover placement="bottom end" size="M" hideArrow padding="none" aria-label={props.label}>
      <Dialog aria-label={props.label} className={`${styles.dialog} ${styles.popoverDialog} ${props.dialogClassName ?? ""}`}>
        <DrawerContent
          title={props.title}
          headerBehavior={props.headerBehavior}
          footerBehavior={props.footerBehavior}
          bodyClassName={props.bodyClassName}
          footer={hideDesktopFooter ? undefined : props.footer}
        >
          {props.children}
        </DrawerContent>
      </Dialog>
    </Popover>
  );
}

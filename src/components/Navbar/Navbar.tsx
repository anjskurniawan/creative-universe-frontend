"use client";

import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import AppIcon from "./AppIcon";
import NavbarActions, { type NavbarAction } from "./NavbarActions";
import styles from "./Navbar.module.css";

interface NavbarProps {
  avatarSrc?: string;
  className?: string;
  onAction?: (action: NavbarAction) => void;
}

export default function Navbar({
  avatarSrc,
  className = "",
  onAction,
}: NavbarProps) {
  return (
    <header className={`global-navbar ${styles["global-navbar"]} sticky top-0 z-40 m-0 h-14 w-full shrink-0 border-0 border-b border-solid ${className} ${style({ backgroundColor: "layer-2", "--navbar-mobile-background": { type: "backgroundColor", value: "layer-1" }, borderColor: "gray-200" })}`}>
      <nav
        aria-label="Global navigation"
        className="flex h-full w-full items-center justify-between gap-2 px-3 sm:px-6"
      >
        <AppIcon />

        <NavbarActions avatarSrc={avatarSrc} onAction={onAction} />
      </nav>
    </header>
  );
}

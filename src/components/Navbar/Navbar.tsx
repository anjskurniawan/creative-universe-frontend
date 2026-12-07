"use client";

import AppIcon from "./AppIcon";
import NavbarActions, { type NavbarAction } from "./NavbarActions";

interface NavbarProps {
  avatarSrc?: string;
  onAction?: (action: NavbarAction) => void;
}

export default function Navbar({
  avatarSrc,
  onAction,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 m-0 h-14 w-full shrink-0 border-0 border-b border-solid border-neutral-200 bg-white">
      <nav
        aria-label="Global navigation"
        className="flex h-full w-full items-center justify-between px-3 sm:px-6"
      >
        <AppIcon />

        <NavbarActions avatarSrc={avatarSrc} onAction={onAction} />
      </nav>
    </header>
  );
}

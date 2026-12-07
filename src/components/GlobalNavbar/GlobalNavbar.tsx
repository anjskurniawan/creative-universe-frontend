"use client";

import BrandLogo from "./BrandLogo";
import NavbarActions, { type NavbarAction } from "./NavbarActions";

interface GlobalNavbarProps {
  avatarSrc?: string;
  onAction?: (action: NavbarAction) => void;
}

export default function GlobalNavbar({
  avatarSrc,
  onAction,
}: GlobalNavbarProps) {
  return (
    <header className="sticky top-0 z-40 m-0 h-14 w-full shrink-0 border-b border-solid border-neutral-200 bg-white">
      <nav
        aria-label="Global navigation"
        className="flex h-full w-full items-center justify-between px-3 sm:px-6"
      >
        <BrandLogo />

        <NavbarActions avatarSrc={avatarSrc} onAction={onAction} />
      </nav>
    </header>
  );
}

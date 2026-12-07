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
    <header className="sticky top-0 z-40 h-16 w-full border-b border-solid border-neutral-200 bg-white">
      <nav
        aria-label="Global navigation"
        className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6"
      >
        <BrandLogo />

        <NavbarActions avatarSrc={avatarSrc} onAction={onAction} />
      </nav>
    </header>
  );
}

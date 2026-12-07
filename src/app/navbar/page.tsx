"use client";

import { useState } from "react";
import GlobalNavbar from "@/components/GlobalNavbar";
import type { NavbarAction } from "@/components/GlobalNavbar";

export default function NavbarPreview() {
  const [lastAction, setLastAction] = useState<NavbarAction | null>(null);

  return (
    <div className="min-h-screen bg-neutral-100">
      <GlobalNavbar onAction={setLastAction} />

      <main className="p-6">
        <p className="text-sm text-neutral-500">
          Last action: {lastAction ?? "None"}
        </p>
      </main>
    </div>
  );
}

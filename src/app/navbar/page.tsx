"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import type { NavbarAction } from "@/components/Navbar";

export default function NavbarPreview() {
  const [lastAction, setLastAction] = useState<NavbarAction | null>(null);

  return (
    <div className="min-h-screen bg-neutral-100">
      <Navbar onAction={setLastAction} />

      <main className="p-6">
        <p className="text-sm text-neutral-500">
          Last action: {lastAction ?? "None"}
        </p>
      </main>
    </div>
  );
}

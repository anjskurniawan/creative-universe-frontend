"use client";

import { useState } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Navbar from "@/components/Navbar";
import type { NavbarAction } from "@/components/Navbar";

export default function NavbarPreview() {
  const [lastAction, setLastAction] = useState<NavbarAction | null>(null);

  return (
    <div className={`min-h-screen ${style({ backgroundColor: "base" })}`}>
      <Navbar onAction={setLastAction} />

      <main className="p-6">
        <p className={style({ font: "detail", color: "gray-700" })}>
          Last action: {lastAction ?? "None"}
        </p>
      </main>
    </div>
  );
}

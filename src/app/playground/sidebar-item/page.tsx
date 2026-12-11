"use client";

import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

function ItemSpecimen({
  name,
  description,
  children,
}: {
  name: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div className={`flex h-[120px] min-w-0 items-center justify-center ${style({ backgroundColor: "layer-1" })}`}>
        {children}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className={style({ font: "heading-sm" })}>{name}</h2>
        <p className={style({ font: "body-sm", color: "gray-700" })}>
          {description}
        </p>
      </div>
    </section>
  );
}

export default function SidebarItemPlaygroundPage() {
  return (
    <main className="grid min-w-0 flex-1 grid-cols-1 content-start gap-4 md:grid-cols-8 md:gap-6" aria-label="Sidebar Item">
      <ItemSpecimen
        name="Example Item"
        description="Describe the item's purpose, when to use it, and any relevant usage constraints."
      >
        <span className={style({ font: "body-sm", color: "gray-700" })}>Preview</span>
      </ItemSpecimen>
    </main>
  );
}

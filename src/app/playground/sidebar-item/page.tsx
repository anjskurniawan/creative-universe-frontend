"use client";

import { useState, type ReactNode } from "react";
import Home from "@react-spectrum/s2/icons/Home";
import { RailItem, type RailItemVariant } from "@/components/AppSideNav";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

function ItemSpecimen({
  id,
  name,
  description,
  children,
}: {
  id: string;
  name: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex min-w-0 flex-col gap-3">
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
  const [selected, setSelected] = useState<RailItemVariant | null>(null);

  return (
    <main className="grid min-w-0 flex-1 grid-cols-1 content-start gap-4 md:grid-cols-8 md:gap-6" aria-label="Sidebar Item">
      <ItemSpecimen
        id="rail-icon-only"
        name="Rail Item: Icon Only"
        description="Use in a fixed, non-expandable navigation rail when the destination can be identified by its icon. A tooltip provides the label."
      >
        <RailItem
          icon={<Home />}
          label="Home"
          href="#rail-icon-only"
          variant="icon-only"
          isSelected={selected === "icon-only"}
          onPress={() => setSelected("icon-only")}
        />
      </ItemSpecimen>
      <ItemSpecimen
        id="rail-icon-label"
        name="Rail Item: Icon + Label"
        description="Use in a fixed, non-expandable navigation rail when a persistent short label is needed to clarify the destination."
      >
        <RailItem
          icon={<Home />}
          label="Home"
          href="#rail-icon-label"
          variant="icon-label"
          isSelected={selected === "icon-label"}
          onPress={() => setSelected("icon-label")}
        />
      </ItemSpecimen>
    </main>
  );
}

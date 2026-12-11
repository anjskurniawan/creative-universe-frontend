"use client";

import { useState } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Link } from "@react-spectrum/s2/Link";
import { NumberField } from "@react-spectrum/s2/NumberField";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { SideNavItem, SideNavItemContent, SideNavItemLink, Text } from "@react-spectrum/s2/SideNav";
import { Switch } from "@react-spectrum/s2/Switch";
import { TextField } from "@react-spectrum/s2/TextField";
import File from "@react-spectrum/s2/icons/File";
import Folder from "@react-spectrum/s2/icons/Folder";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { MinimizedStyle, StateControl } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";

const panelSpacing = style({ marginEnd: 16 });
const destinations = [
  { id: "overview", name: "Overview" },
  { id: "active", name: "Active projects" },
  { id: "archive", name: "Archive" },
] as const;

export default function HeaderSidePlaygroundPage() {
  const [stateControl, setStateControl] = useState<StateControl>("panel");
  const [minimizedStyle, setMinimizedStyle] = useState<MinimizedStyle>("partial");
  const [label, setLabel] = useState("");
  const [selectedRoute, setSelectedRoute] = useState<string | null>("#overview");
  const [expandProjects, setExpandProjects] = useState(true);
  const [showItems, setShowItems] = useState(true);
  const [addSpacing, setAddSpacing] = useState(false);
  const [width, setWidth] = useState(NaN);
  const [minWidth, setMinWidth] = useState(160);
  const [maxWidth, setMaxWidth] = useState(400);
  const [isResizable, setResizable] = useState(false);
  const [dragToMinimize, setDragToMinimize] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);

  function renderItem({ id, name }: typeof destinations[number]) {
    const href = `#${id}`;
    return (
      <SideNavItem key={id} id={id} href={href} textValue={name}>
        <SideNavItemContent>
          <SideNavItemLink><File /><Text>{name}</Text></SideNavItemLink>
        </SideNavItemContent>
      </SideNavItem>
    );
  }

  return (
    <Layout
      key={previewKey}
      variant="header-side"
      sideNav={{
        stateControl,
        minimizedStyle,
        label: label.trim() || undefined,
        selectedRoute,
        defaultExpandedKeys: expandProjects ? ["projects"] : [],
        styles: addSpacing ? panelSpacing : undefined,
        width: Number.isFinite(width) ? width : undefined,
        minWidth,
        maxWidth,
        isResizable,
        dragToMinimize,
        children: showItems ? (
          <>
            {renderItem(destinations[0])}
            <SideNavItem id="projects" textValue="Projects">
              <SideNavItemContent><Folder /><Text>Projects</Text></SideNavItemContent>
              {destinations.slice(1).map(renderItem)}
            </SideNavItem>
          </>
        ) : undefined,
      }}
    >
      <main className="flex min-h-full min-w-0 flex-col gap-6 p-4 sm:p-6">
        <header className="flex flex-col items-start gap-2">
          <Link href="/playground">UI Playground</Link>
          <h1 className={style({ font: "heading-lg" })}>Header + Side Navigation</h1>
          <p className={style({ font: "body" })}>Configure the Side Navigation through Layout. On mobile, use the Navbar hamburger to open it.</p>
        </header>
        <section aria-labelledby="configuration-heading" className="flex flex-col items-start gap-4">
          <h2 id="configuration-heading" className={style({ font: "heading-sm" })}>Configuration</h2>
          <div className="flex flex-wrap items-start gap-4">
            <Picker label="Desktop state control" value={stateControl} onChange={value => { if (value === "panel" || value === "hamburger") setStateControl(value); }}>
              <PickerItem id="panel">Panel toggle</PickerItem>
              <PickerItem id="hamburger">Navbar hamburger</PickerItem>
            </Picker>
            <Picker label="Desktop minimized style" value={minimizedStyle} onChange={value => { if (value === "partial" || value === "full") setMinimizedStyle(value); }}>
              <PickerItem id="partial">Partial</PickerItem>
              <PickerItem id="full">Full</PickerItem>
            </Picker>
            <TextField label="Accessible navigation label" placeholder="App frame navigation" value={label} onChange={setLabel} />
            <Picker label="Selected route override" value={selectedRoute ?? "none"} onChange={value => { if (typeof value === "string") setSelectedRoute(value === "none" ? null : value); }}>
              <PickerItem id="none">None</PickerItem>
              {destinations.map(item => <PickerItem key={item.id} id={`#${item.id}`}>{item.name}</PickerItem>)}
            </Picker>
          </div>
          <div className="flex flex-wrap items-start gap-4">
            <NumberField label="Initial width (px)" placeholder="Auto" minValue={0} value={width} onChange={setWidth} />
            <NumberField label="Minimum width (px)" minValue={0} value={minWidth} onChange={setMinWidth} />
            <NumberField label="Maximum width (px)" minValue={0} value={maxWidth} onChange={setMaxWidth} />
          </div>
          <div className="flex flex-wrap gap-4">
            <Switch isSelected={showItems} onChange={setShowItems}>Show dummy items</Switch>
            <Switch isSelected={expandProjects} onChange={setExpandProjects}>Expand Projects initially</Switch>
            <Switch isSelected={addSpacing} onChange={setAddSpacing}>Add 16 px panel spacing</Switch>
            <Switch isSelected={isResizable} onChange={setResizable}>Resizable</Switch>
            <Switch isSelected={dragToMinimize} onChange={setDragToMinimize}>Drag to minimize</Switch>
          </div>
          <Button variant="secondary" onPress={() => setPreviewKey(key => key + 1)}>Remount preview</Button>
          <p className={style({ font: "body", color: "neutral-subdued" })}>Remount to apply initial expansion and clear a dragged width. Full minimize uses the Navbar hamburger.</p>
        </section>
        <section aria-label="Dummy destinations" className="flex flex-col gap-4">
          {destinations.map(item => (
            <section key={item.id} id={item.id} aria-labelledby={`${item.id}-heading`}>
              <h2 id={`${item.id}-heading`} className={style({ font: "heading-sm" })}>{item.name}</h2>
              <p className={style({ font: "body" })}>Dummy destination inside the Content Area.</p>
            </section>
          ))}
        </section>
      </main>
    </Layout>
  );
}
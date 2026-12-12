"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { RouterProvider } from "react-aria-components";
import { ActionMenu, MenuItem } from "@react-spectrum/s2/ActionMenu";
import { Link } from "@react-spectrum/s2/Link";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { SegmentedControl, SegmentedControlItem } from "@react-spectrum/s2/SegmentedControl";
import { SideNavHeader, SideNavItem, SideNavItemContent, SideNavItemLink, SideNavSection, Text } from "@react-spectrum/s2/SideNav";
import { Switch } from "@react-spectrum/s2/Switch";
import File from "@react-spectrum/s2/icons/File";
import Folder from "@react-spectrum/s2/icons/Folder";
import Add from "@react-spectrum/s2/icons/Add";
import HelpCircle from "@react-spectrum/s2/icons/HelpCircle";
import Home from "@react-spectrum/s2/icons/Home";
import Apps from "@react-spectrum/s2/icons/Apps";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { SidebarItem, type MinimizedStyle, type SideNavSurface, type StateControl } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";
import "./rail-example.css";
import contentStyles from "./content-area-preview.module.css";

type ContentLayout = "single" | "vertical";

const destinations = [
  { id: "overview", name: "Overview" },
  { id: "active", name: "Active projects" },
  { id: "archive", name: "Archive" },
  { id: "library", name: "Library" },
  { id: "shared", name: "Shared files" },
  { id: "actions", name: "Item with actions" },
  { id: "help", name: "Help" },
] as const;

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getDefaultRoute() {
  return "#overview";
}

function getCurrentRoute() {
  return window.location.hash || getDefaultRoute();
}

export default function HeaderSidePlaygroundPage() {
  const router = useRouter();
  const [stateControl, setStateControl] = useState<StateControl>("panel");
  const [minimizedStyle, setMinimizedStyle] = useState<MinimizedStyle>("partial");
  const [surface, setSurface] = useState<SideNavSurface>("header");
  const currentRoute = useSyncExternalStore(subscribeToHash, getCurrentRoute, getDefaultRoute);
  const [showItems, setShowItems] = useState(true);
  const [isResizable, setResizable] = useState(false);
  const [dragToMinimize, setDragToMinimize] = useState(false);
  const [createPreviewCount, setCreatePreviewCount] = useState(0);
  const [contentLayout, setContentLayout] = useState<ContentLayout>("single");

  function renderItem({ id, name }: typeof destinations[number]) {
    const href = `#${id}`;
    return (
      <SidebarItem key={id} id={id} href={href} icon={<File />} label={name} />
    );
  }

  const layout = (
    <Layout
      variant="header-side"
      sideNav={{
        stateControl,
        minimizedStyle,
        surface,
        selectedRoute: currentRoute,
        minWidth: 200,
        isResizable,
        dragToMinimize,
        topContent: <SidebarItem type="action" icon={<Add />} label="New" onPress={() => setCreatePreviewCount(count => count + 1)} />,
        endContent: showItems ? (
          <SideNavSection aria-label="Support">
            <SidebarItem id="help" href="#help" icon={<HelpCircle />} label="Help" />
          </SideNavSection>
        ) : undefined,
        children: showItems ? (
          <>
            <SideNavSection aria-label="Navigation">
              {renderItem(destinations[0])}
              <SidebarItem id="projects" icon={<Folder />} label="Projects">
                <SidebarItem id="active" icon={<Folder />} label="Active projects">
                  <SidebarItem id="project-detail" href="#project-detail" icon={<File />} label="Project detail" />
                  <SidebarItem id="project-notes" href="#project-notes" label="Project notes" />
                </SidebarItem>
                <SidebarItem id="archive" href="#archive" label="Archive" />
              </SidebarItem>
              <SidebarItem id="library" href="#library" icon={<Folder />} label="Library">
                {renderItem(destinations[4])}
              </SidebarItem>
            </SideNavSection>
            <SideNavSection>
              <SideNavHeader>Examples</SideNavHeader>
              <SidebarItem
                id="actions"
                href="#actions"
                icon={<File />}
                label="Item with actions"
                trailing={<ActionMenu><MenuItem id="example">Example action</MenuItem></ActionMenu>}
              />
              <SidebarItem id="disabled" href="#disabled" icon={<File />} label="Unavailable" isDisabled />
            </SideNavSection>
            <SideNavSection>
              <SideNavHeader>Icon and label example</SideNavHeader>
              <SideNavItem id="rail-example-home" href="#rail-example-home" textValue="Home">
                <SideNavItemContent><SideNavItemLink><Home /><Text>Home</Text></SideNavItemLink></SideNavItemContent>
              </SideNavItem>
              <SideNavItem id="rail-example-apps" href="#rail-example-apps" textValue="Apps">
                <SideNavItemContent><SideNavItemLink><Apps /><Text>Apps</Text></SideNavItemLink></SideNavItemContent>
              </SideNavItem>
              <SideNavItem id="rail-example-files" href="#rail-example-files" textValue="Files">
                <SideNavItemContent><SideNavItemLink><Folder /><Text>Files</Text></SideNavItemLink></SideNavItemContent>
              </SideNavItem>
            </SideNavSection>
          </>
        ) : undefined,
      }}
    >
      <main data-playground-content-area={contentLayout} className={contentStyles.layout}>
        <section aria-labelledby="content-area-heading" className={`${contentStyles.section} ${contentStyles.primary} ${style({ backgroundColor: "base" })}`}>
        <header className="flex flex-col items-start gap-2">
          <Link href="/playground">UI Playground</Link>
          <h1 id="content-area-heading" className={style({ font: "heading-lg" })}>Header + Side Navigation</h1>
          {createPreviewCount > 0 && <p role="status">New action previewed {createPreviewCount} {createPreviewCount === 1 ? "time" : "times"}.</p>}
        </header>
        <div role="group" aria-labelledby="configuration-heading" className="flex flex-col items-start gap-4">
          <h2 id="configuration-heading" className={style({ font: "heading-sm" })}>Configuration</h2>
          <div className={contentStyles.layoutControl}>
            <SegmentedControl aria-label="Content area layout" selectedKey={contentLayout} onSelectionChange={key => {
              if (key === "single" || key === "vertical") setContentLayout(key);
            }}>
              <SegmentedControlItem id="single">Single</SegmentedControlItem>
              <SegmentedControlItem id="vertical">Vertical</SegmentedControlItem>
            </SegmentedControl>
          </div>
          <div className="flex flex-wrap items-start gap-4">
            <Picker label="Desktop state control" value={stateControl} onChange={value => { if (value === "panel" || value === "hamburger") setStateControl(value); }}>
              <PickerItem id="panel">Panel toggle</PickerItem>
              <PickerItem id="hamburger">Navbar hamburger</PickerItem>
            </Picker>
            <Picker label="Desktop minimized style" value={minimizedStyle} onChange={value => { if (value === "partial" || value === "full") setMinimizedStyle(value); }}>
              <PickerItem id="partial">Partial</PickerItem>
              <PickerItem id="full">Full</PickerItem>
            </Picker>
            <Picker label="Sidebar surface" value={surface} onChange={value => { if (value === "header" || value === "independent") setSurface(value); }}>
              <PickerItem id="header">Match header</PickerItem>
              <PickerItem id="independent">Separate surface</PickerItem>
            </Picker>
          </div>
          <div className="flex flex-wrap gap-4">
            <Switch isSelected={showItems} onChange={setShowItems}>Show dummy items</Switch>
            <Switch isSelected={isResizable} onChange={setResizable}>Resizable</Switch>
            <Switch isSelected={dragToMinimize} onChange={setDragToMinimize}>Drag to minimize</Switch>
          </div>
        </div>
        </section>
        {contentLayout !== "single" && <section aria-label="Content area 2" className={`${contentStyles.section} ${style({ backgroundColor: "base" })}`} />}
      </main>
    </Layout>
  );

  return (
    <RouterProvider navigate={(href, options) => {
      if (href.startsWith("#")) {
        window.location.hash = href;
      } else {
        router.push(href, options);
      }
    }}>
      {layout}
    </RouterProvider>
  );
}

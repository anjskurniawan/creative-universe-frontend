"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { RouterProvider } from "react-aria-components";
import { Button } from "@react-spectrum/s2/Button";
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
import type { MinimizedStyle, SideNavSurface, StateControl } from "@/components/AppSideNav";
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
      <SideNavItem key={id} id={id} href={href} textValue={name}>
        <SideNavItemContent>
          <SideNavItemLink><File /><Text>{name}</Text></SideNavItemLink>
        </SideNavItemContent>
      </SideNavItem>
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
        topContent: <Button variant="accent" aria-label="New" onPress={() => setCreatePreviewCount(count => count + 1)}><Add /><span data-create-label>New</span></Button>,
        endContent: showItems ? (
          <SideNavSection aria-label="Support">
            <SideNavItem id="help" href="#help" textValue="Help">
              <SideNavItemContent><SideNavItemLink><HelpCircle /><Text>Help</Text></SideNavItemLink></SideNavItemContent>
            </SideNavItem>
          </SideNavSection>
        ) : undefined,
        children: showItems ? (
          <>
            <SideNavSection aria-label="Navigation">
              {renderItem(destinations[0])}
              <SideNavItem id="projects" textValue="Projects">
                <SideNavItemContent><Folder /><Text>Projects</Text></SideNavItemContent>
                <SideNavItem id="active" textValue="Active projects">
                  <SideNavItemContent><Folder /><Text>Active projects</Text></SideNavItemContent>
                  <SideNavItem id="project-detail" href="#project-detail" textValue="Project detail">
                    <SideNavItemContent><SideNavItemLink><File /><Text>Project detail</Text></SideNavItemLink></SideNavItemContent>
                  </SideNavItem>
                  <SideNavItem id="project-notes" href="#project-notes" textValue="Project notes">
                    <SideNavItemContent><SideNavItemLink><Text>Project notes</Text></SideNavItemLink></SideNavItemContent>
                  </SideNavItem>
                </SideNavItem>
                <SideNavItem id="archive" href="#archive" textValue="Archive">
                  <SideNavItemContent><SideNavItemLink><Text>Archive</Text></SideNavItemLink></SideNavItemContent>
                </SideNavItem>
              </SideNavItem>
              <SideNavItem id="library" href="#library" textValue="Library">
                <SideNavItemContent><SideNavItemLink><Folder /><Text>Library</Text></SideNavItemLink></SideNavItemContent>
                {renderItem(destinations[4])}
              </SideNavItem>
            </SideNavSection>
            <SideNavSection>
              <SideNavHeader>Examples</SideNavHeader>
              <SideNavItem id="actions" href="#actions" textValue="Item with actions">
                <SideNavItemContent>
                  <SideNavItemLink><File /><Text>Item with actions</Text></SideNavItemLink>
                  <ActionMenu><MenuItem id="example">Example action</MenuItem></ActionMenu>
                </SideNavItemContent>
              </SideNavItem>
              <SideNavItem id="disabled" href="#disabled" textValue="Unavailable" isDisabled>
                <SideNavItemContent><SideNavItemLink><File /><Text>Unavailable</Text></SideNavItemLink></SideNavItemContent>
              </SideNavItem>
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

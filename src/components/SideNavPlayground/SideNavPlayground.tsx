"use client";

import { useState, type ReactNode } from "react";
import { ToggleButton } from "@react-spectrum/s2/ToggleButton";
import { Link } from "@react-spectrum/s2/Link";
import { Switch } from "@react-spectrum/s2/Switch";
import { SegmentedControl, SegmentedControlItem } from "@react-spectrum/s2/SegmentedControl";
import { SideNavSection } from "@react-spectrum/s2/SideNav";
import { ActionMenu, MenuItem } from "@react-spectrum/s2/ActionMenu";
import { RouterProvider } from "react-aria-components";
import Add from "@react-spectrum/s2/icons/Add";
import File from "@react-spectrum/s2/icons/File";
import Folder from "@react-spectrum/s2/icons/Folder";
import HelpCircle from "@react-spectrum/s2/icons/HelpCircle";
import Home from "@react-spectrum/s2/icons/Home";
import Apps from "@react-spectrum/s2/icons/Apps";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import AppSideNav, { ActionItem, NavigationItem, RailItem, SideNavSectionDivider, AppSideNavTrigger, useAppSideNavState, type StateControl, type MinimizedStyle } from "@/components/AppSideNav";
import { useTheme } from "@/providers/ThemeProvider";

function SidebarComparison({ label, control, initialCollapsed, children, onNew, showGuides }: {
  label: string;
  control: StateControl;
  initialCollapsed: boolean;
  children: ReactNode;
  onNew: () => void;
  showGuides: boolean;
}) {
  const baseState = useAppSideNavState(control, "partial");
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [route, setRoute] = useState("#overview");
  const previewState = { ...baseState, isCollapsed: collapsed, onCollapsedChange: setCollapsed };

  return (
    <div className="flex min-h-0 flex-col gap-2" data-sidebar-comparison={label}>
      <div className="flex min-h-16 items-center gap-1">
        {control === "hamburger" && <AppSideNavTrigger state={previewState} />}
        <span className={style({ font: "body-sm" })}>{label}</span>
      </div>
      <div className="flex min-h-0 flex-1">
        <RouterProvider navigate={setRoute}>
          <AppSideNav
            label={label}
            debugGuides={showGuides}
            state={previewState}
            width={208}
            selectedRoute={route}
            surface="header"
            inset
            topContent={<ActionItem icon={<Add />} label="New" onPress={onNew} />}
            endContent={<SideNavSection aria-label="Support"><NavigationItem id="help" href="#help" icon={<HelpCircle />} label="Help" /></SideNavSection>}
          >{children}</AppSideNav>
        </RouterProvider>
      </div>
    </div>
  );
}

export default function SideNavPlayground() {
  const { isDarkMode, setDarkMode } = useTheme();
  const [stateControl, setStateControl] = useState<StateControl>("panel");
  const [minimizedStyle, setMinimizedStyle] = useState<MinimizedStyle>("partial");
  const state = useAppSideNavState(stateControl, minimizedStyle);
  const [isResizable, setResizable] = useState(false);
  const [dragToMinimize, setDragToMinimize] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState("#overview");
  const [fixedRoute, setFixedRoute] = useState("#rail-home");
  const [iconOnlyRoute, setIconOnlyRoute] = useState("#icon-home");
  const [navigationMode, setNavigationMode] = useState<"sidebar" | "fixed">("sidebar");
  const [showGuides, setShowGuides] = useState(true);
  const [newCount, setNewCount] = useState(0);
  const isFixedRail = navigationMode === "fixed" && !state.isMobile;

  const sidebarItems = <>
                <SideNavSection aria-label="Navigation">
                  <NavigationItem id="overview" href="#overview" icon={<File />} label="Overview" />
                  <NavigationItem id="projects" icon={<Folder />} label="Projects">
                    <NavigationItem id="projects-overview" href="#projects" label="Overview" />
                    <NavigationItem id="active" icon={<Folder />} label="Active projects">
                      <NavigationItem id="project-detail" href="#project-detail" icon={<File />} label="Project detail" />
                      <NavigationItem id="project-notes" href="#project-notes" label="Project notes" />
                    </NavigationItem>
                    <NavigationItem id="archive" href="#archive" label="Archive" />
                  </NavigationItem>
                  <NavigationItem id="library" icon={<Folder />} label="Library">
                    <NavigationItem id="library-overview" href="#library" label="Overview" />
                    <NavigationItem id="shared" href="#shared" icon={<File />} label="Shared files" />
                  </NavigationItem>
                </SideNavSection>
                <SideNavSection>
                  <SideNavSectionDivider label="Examples" />
                  <NavigationItem id="actions" href="#actions" icon={<File />} label="Item with actions" trailing={<ActionMenu><MenuItem id="example">Example action</MenuItem></ActionMenu>} />
                  <NavigationItem id="disabled" href="#disabled" icon={<File />} label="Unavailable" isDisabled />
                </SideNavSection>
  </>;

  return (
    <div className={`flex h-dvh min-h-0 flex-col overflow-hidden ${style({ backgroundColor: "base" })}`}>
      <div data-sidenav-playground data-fixed-rail={isFixedRail ? "" : undefined} className={`flex min-h-0 flex-1 flex-col gap-3 p-3 ${style({ backgroundColor: "layer-1" })}`}>
        <section aria-label="Side navigation preview" className={`flex min-h-0 flex-1 flex-col overflow-hidden border border-solid ${style({ borderColor: "gray-200", borderRadius: "lg", backgroundColor: "layer-1" })}`}>
          <div className="flex min-h-0 flex-1 gap-2 p-2">
            {(isFixedRail || state.isMobile) && <RouterProvider navigate={href => isFixedRail ? setFixedRoute(href) : setSelectedRoute(href)}>
              <AppSideNav
                label="App frame navigation"
                debugGuides={showGuides}
                mode={isFixedRail ? "fixed" : "sidebar"}
                railVariant="icon-label"
                state={state}
                width={208}
                minWidth={160}
                maxWidth={400}
                isResizable={!isFixedRail && isResizable}
                dragToMinimize={!isFixedRail && dragToMinimize}
                selectedRoute={isFixedRail ? fixedRoute : selectedRoute}
                surface="header"
                inset
                topContent={<ActionItem icon={<Add />} label="New" onPress={() => setNewCount(value => value + 1)} />}
                endContent={isFixedRail
                  ? <SideNavSection aria-label="Support"><RailItem id="help" href="#rail-help" icon={<HelpCircle />} label="Help" /><RailItem id="support-files" href="#rail-support-files" icon={<File />} label="Resources" /></SideNavSection>
                  : <SideNavSection aria-label="Support"><NavigationItem id="help" href="#help" icon={<HelpCircle />} label="Help" /></SideNavSection>}
              >
                {isFixedRail ? (
                  <SideNavSection aria-label="Fixed rail navigation">
                    <RailItem id="home" href="#rail-home" icon={<Home />} label="Home" />
                    <RailItem id="apps" href="#rail-apps" icon={<Apps />} label="Apps" />
                    <RailItem id="files" href="#rail-files" icon={<Folder />} label="Files" />
                  </SideNavSection>
                ) : sidebarItems}
              </AppSideNav>
            </RouterProvider>}
            {!isFixedRail && !state.isMobile && <>
              <SidebarComparison showGuides={showGuides} label="Panel · Expanded" control="panel" initialCollapsed={false} onNew={() => setNewCount(value => value + 1)}>{sidebarItems}</SidebarComparison>
              <SidebarComparison showGuides={showGuides} label="Panel · Collapse" control="panel" initialCollapsed onNew={() => setNewCount(value => value + 1)}>{sidebarItems}</SidebarComparison>
              <SidebarComparison showGuides={showGuides} label="External · Expanded" control="hamburger" initialCollapsed={false} onNew={() => setNewCount(value => value + 1)}>{sidebarItems}</SidebarComparison>
              <SidebarComparison showGuides={showGuides} label="External · Collapse" control="hamburger" initialCollapsed onNew={() => setNewCount(value => value + 1)}>{sidebarItems}</SidebarComparison>
            </>}
            {isFixedRail && <div data-icon-only-rail className="flex min-h-0">
              <RouterProvider navigate={setIconOnlyRoute}>
                <AppSideNav
                  label="Icon-only fixed rail"
                  debugGuides={showGuides}
                  mode="fixed"
                  railVariant="icon-only"
                  state={state}
                  width={208}
                  selectedRoute={iconOnlyRoute}
                  surface="header"
                  inset
                  topContent={<ActionItem icon={<Add />} label="New" onPress={() => setNewCount(value => value + 1)} />}
                  endContent={<SideNavSection aria-label="Icon-only support"><RailItem id="right-help" href="#icon-help" icon={<HelpCircle />} label="Help" /><RailItem id="right-resources" href="#icon-resources" icon={<File />} label="Resources" /></SideNavSection>}
                >
                  <SideNavSection aria-label="Icon-only navigation">
                    <RailItem id="right-home" href="#icon-home" icon={<Home />} label="Home" />
                    <RailItem id="right-apps" href="#icon-apps" icon={<Apps />} label="Apps" />
                    <RailItem id="right-files" href="#icon-files" icon={<Folder />} label="Files" />
                  </SideNavSection>
                </AppSideNav>
              </RouterProvider>
            </div>}
            <main className={`flex min-w-0 flex-1 flex-col items-start gap-4 overflow-auto p-4 sm:p-6 ${style({ backgroundColor: "layer-2", borderRadius: "lg" })}`}>
              <div className="flex flex-wrap items-center gap-3">
                {!isFixedRail && state.isMobile && state.stateControl === "hamburger" && <AppSideNavTrigger state={state} />}
                <Link href="/playground">UI Playground</Link>
                <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
              </div>
              <SegmentedControl aria-label="Navigation mode" selectedKey={isFixedRail ? "fixed" : "sidebar"} onSelectionChange={key => {
                if (key === "sidebar" || key === "fixed") setNavigationMode(key);
              }}>
                <SegmentedControlItem id="sidebar">Expandable sidebar</SegmentedControlItem>
                <SegmentedControlItem id="fixed" isDisabled={state.isMobile}>Fixed rail</SegmentedControlItem>
              </SegmentedControl>
              <Switch isSelected={showGuides} onChange={setShowGuides}>Color guides</Switch>
              {!isFixedRail && state.isMobile && <>
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Desktop minimized style">
                <ToggleButton isSelected={minimizedStyle === "partial"} onChange={selected => { if (selected) setMinimizedStyle("partial"); }}>Partial</ToggleButton>
                <ToggleButton isSelected={minimizedStyle === "full"} onChange={selected => { if (selected) setMinimizedStyle("full"); }}>Full</ToggleButton>
              </div>
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Desktop state control">
                <ToggleButton isDisabled={minimizedStyle === "full"} isSelected={minimizedStyle === "partial" && stateControl === "panel"} onChange={selected => { if (selected) setStateControl("panel"); }}>Panel</ToggleButton>
                <ToggleButton isSelected={minimizedStyle === "full" || stateControl === "hamburger"} onChange={selected => { if (selected && minimizedStyle === "partial") setStateControl("hamburger"); }}>Hamburger</ToggleButton>
                {!state.isMobile && minimizedStyle === "full" && <span className={style({ font: "body", color: "neutral-subdued" })}>Full minimize uses the hamburger control.</span>}
                {state.isMobile && <span className={style({ font: "body", color: "neutral-subdued" })}>Use the hamburger to open navigation.</span>}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Switch isSelected={isResizable} onChange={setResizable} isDisabled={state.isMobile}>Resizable</Switch>
                <Switch isSelected={dragToMinimize} onChange={setDragToMinimize} isDisabled={state.isMobile || !isResizable}>Drag to minimize</Switch>
                {!state.isMobile && isResizable && <span className={style({ font: "body", color: "neutral-subdued" })}>{dragToMinimize ? "Drag inward and release at 160 px to minimize." : "Drag the panel edge or use its arrow keys (160–400 px)."}</span>}
              </div>
              </>}
              <span role="status" className="sr-only">{newCount > 0 ? `New action previewed ${newCount} times.` : ""}</span>
            </main>

          </div>
        </section>
      </div>
    </div>
  );
}

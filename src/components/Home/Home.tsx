"use client";

import { useRef, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

import { AppShell, Container, Grid } from "@/components/Layout";
import OperationalAttention from "@/components/OperationalAttention";
import Greeting from "./Greeting";
import AttentionPanel from "./AttentionPanel";
import CreaAI from "./CreaAI";
import WorkspaceList from "./WorkspaceList";
import WorkspaceActions from "./WorkspaceActions";
import DashboardAccess from "./DashboardAccess";
import { getHomeConfig } from "./home.config";
import { workspaceByRole } from "./workspace.data";
import type { WorkspaceConfig } from "./workspace.types";
import type { HomeRole } from "./home.types";
import { useHomeExpansion } from "./useHomeExpansion";
import styles from "./Home.module.css";

const AppShowcase = dynamic(() => import("./AppShowcase"), { ssr: false });
const showcaseQuery = "(min-width: 1024px)";

function subscribeShowcase(listener: () => void) {
  const media = window.matchMedia(showcaseQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getShowcaseSnapshot() {
  return window.matchMedia(showcaseQuery).matches;
}

function getServerShowcaseSnapshot() {
  return false;
}

export default function Home({ role = "creative" }: { role?: HomeRole } = {}) {
  const scrollContentRef = useRef<HTMLDivElement>(null);
  const isShowcaseViewport = useSyncExternalStore(subscribeShowcase, getShowcaseSnapshot, getServerShowcaseSnapshot);
  // Temporarily suspend the showcase while reviewing the workspace content.
  const showcaseEnabled = false;
  const showShowcase = showcaseEnabled && isShowcaseViewport;
  const config = getHomeConfig(role);
  const workspace: WorkspaceConfig = workspaceByRole[role];
  const hasAttention = config.attention.length > 0;
  const hasOperational = config.operational.some(item => item.count > 0);
  const { isMobile, isExpanded, setSectionExpanded } = useHomeExpansion(role, hasAttention, hasOperational);
  const section = styles.section;
  const half = `${section} ${styles.half}`;

  return (
    <AppShell className="lg:h-dvh lg:overflow-hidden">
      <Container className="flex flex-1 flex-col py-8 lg:min-h-0 lg:py-10">
        <Grid className="flex-1 lg:min-h-0">
          <div ref={scrollContentRef} className={`${styles.workspace} col-span-4 min-w-0 md:col-span-8 lg:col-span-7 lg:overflow-y-auto`}>
            <div className="grid grid-cols-6 items-start gap-x-6 gap-y-8 pb-1">
              <div className={section}><Greeting {...config.greeting} /></div>
              <div className={section}>
                <CreaAI scrollContentRef={scrollContentRef} role={role} isCollapsible={!isMobile}
                  isExpanded={isExpanded("crea-ai")} onExpandedChange={next => setSectionExpanded("crea-ai", next)} />
              </div>
              {workspace.dashboard && <div className={section}><DashboardAccess action={workspace.dashboard} /></div>}
              {role === "user" && <div className={section}><WorkspaceActions id="home-quick-actions" title="Quick Actions" variant="tiles" actions={workspace.actions} /></div>}
              {workspace.primary && <div className={section}><WorkspaceList id="home-primary" {...workspace.primary} /></div>}
              {hasOperational && config.operationalRole && (
                <div className={hasAttention ? half : section}>
                  <OperationalAttention role={config.operationalRole} items={config.operational}
                    isCollapsible={!isMobile} isExpanded={isExpanded("operational-attention")}
                    onExpandedChange={next => setSectionExpanded("operational-attention", next)} />
                </div>
              )}
              {hasAttention && (
                <div className={hasOperational || workspace.upcoming?.length ? half : section}>
                  <AttentionPanel items={config.attention} role={role} isCollapsible={!isMobile}
                    isExpanded={isExpanded("need-attention")} onExpandedChange={next => setSectionExpanded("need-attention", next)} />
                </div>
              )}
              {workspace.upcoming && workspace.upcoming.length > 0 && (
                <div className={hasAttention && !hasOperational ? half : section}>
                  <WorkspaceList id="home-upcoming" title="Upcoming" items={workspace.upcoming} />
                </div>
              )}
              {role !== "user" && <div className={section}><WorkspaceActions id="home-quick-actions" title="Quick Actions" actions={workspace.actions} /></div>}
              <div className={section}><WorkspaceActions id="home-quick-access" title="Quick Access" actions={workspace.access} /></div>
            </div>
          </div>
          <div className="relative isolate hidden min-w-0 lg:col-span-5 lg:flex lg:items-center">
            <div aria-hidden="true" className={`pointer-events-none absolute -inset-y-10 -right-6 left-0 -z-10 xl:-right-8 ${style({ backgroundColor: "gray-100" })}`} />
            {showShowcase && <AppShowcase role={role} defaultCard={config.defaultCard} />}
          </div>
        </Grid>
      </Container>
    </AppShell>
  );
}
